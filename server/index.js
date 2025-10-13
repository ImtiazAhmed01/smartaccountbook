// server/index.js
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

/* ----------------- uploads dir ----------------- */
const UPLOADS_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
    console.log('Created uploads directory at', UPLOADS_DIR);
}

/* ----------------- middleware ----------------- */
app.use(cors({
    origin: ['http://localhost:5173', 'https://your-frontend-deploy-url.com'], // update frontend URL
}));
app.use(express.json());
app.use('/uploads', express.static(UPLOADS_DIR));

/* ----------------- MongoDB ----------------- */
const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.wknmybf.mongodb.net/dokanLedgerDB?retryWrites=true&w=majority&appName=Cluster0`;
mongoose.connect(uri)
    .then(() => console.log('✅ Connected to MongoDB!'))
    .catch(err => console.error('❌ MongoDB connection error:', err));

/* ----------------- Schemas ----------------- */
const userSchema = new mongoose.Schema({
    name: String,
    email: { type: String, required: true, unique: true },
    uid: { type: String, required: true, unique: true },
});
const User = mongoose.model('User', userSchema);

const historySchema = new mongoose.Schema({
    uid: { type: String, required: true },
    imagePath: { type: String, required: true },
    aiResult: { type: Object },
    isCreditSale: { type: Boolean, default: false },
    customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer' },
    createdAt: { type: Date, default: Date.now }
});
const History = mongoose.model('History', historySchema);

const customerSchema = new mongoose.Schema({
    name: { type: String, required: true },
    phone: { type: String },
    ownerUid: { type: String, required: true }, // Links to the shop owner's Firebase UID
    totalDue: { type: Number, default: 0 },
    createdAt: { type: Date, default: Date.now }
});
const Customer = mongoose.model('Customer', customerSchema);

/* ----------------- multer ----------------- */
const upload = multer({
    storage: multer.diskStorage({
        destination: (req, file, cb) => cb(null, UPLOADS_DIR),
        filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
    }),
    limits: { fileSize: 10 * 1024 * 1024 } // 10 MB
});

/* ----------------- Google Generative AI ----------------- */
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
let SELECTED_GEMINI_MODEL = process.env.GEMINI_MODEL || null;

async function detectGeminiModel(apiKey) {
    if (!apiKey) return null;
    try {
        const fetchFn = global.fetch || require('node-fetch');
        const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;
        const r = await fetchFn(url);
        const body = await r.json();
        if (!Array.isArray(body.models)) return null;
        const candidates = body.models
            .map(m => m.name.replace(/^models\//, ''))
            .filter(name => name.startsWith('gemini') && !name.includes('embed'));
        return candidates[0] || null;
    } catch (err) {
        console.error('detectGeminiModel error:', err);
        return null;
    }
}
(async () => {
    if (!SELECTED_GEMINI_MODEL) {
        SELECTED_GEMINI_MODEL = await detectGeminiModel(process.env.GEMINI_API_KEY);
        console.log('Using Gemini model:', SELECTED_GEMINI_MODEL || 'gemini-1.5-flash');
    }
})();

/* helper: convert file to base64 */
function fileToGenerativePart(filePath, mimeType) {
    return {
        inlineData: {
            data: fs.readFileSync(filePath).toString('base64'),
            mimeType
        }
    };
}
/* ----------------- Routes ----------------- */
app.get('/', (req, res) => res.send('Dokan Ledger AI Server is running!'));

// upsert user
app.post('/users', async (req, res) => {
    const user = req.body;
    if (!user?.uid) return res.status(400).send({ message: 'Missing uid' });
    try {
        const updated = await User.findOneAndUpdate(
            { uid: user.uid },
            user,
            { upsert: true, new: true, setDefaultsOnInsert: true }
        );
        res.status(201).send(updated);
    } catch (err) {
        res.status(500).send({ message: 'Error saving user', error: err.message });
    }
});

/* ----------------- Start server ----------------- */
app.listen(port, () => {
    console.log(`🚀 Server running on port: ${port}`);
});
