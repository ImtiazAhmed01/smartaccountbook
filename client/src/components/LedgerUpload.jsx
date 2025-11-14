// // // // src/components/LedgerUpload.jsx
// // // import React, { useState, useRef } from 'react';
// // // import axios from 'axios';
// // // import { useAuth } from '../contexts/AuthContext';
// // // import { Link } from 'react-router-dom';

// // // const LedgerUpload = () => {
// // //   const { user, loading } = useAuth();
// // //   const [selectedFile, setSelectedFile] = useState(null);
// // //   const [previewUrl, setPreviewUrl] = useState('');
// // //   const [message, setMessage] = useState('');
// // //   const [isLoading, setIsLoading] = useState(false);
// // //   const [aiResult, setAiResult] = useState(null);
// // //   const [rawAiResponse, setRawAiResponse] = useState('');

// // //   const [stream, setStream] = useState(null);
// // //   const videoRef = useRef(null);
// // //   const canvasRef = useRef(null);

// // //   const handleFileChange = (event) => {
// // //     const file = event.target.files[0];
// // //     if (file) {
// // //       setSelectedFile(file);
// // //       setPreviewUrl(URL.createObjectURL(file));
// // //       setMessage('');
// // //       setAiResult(null);
// // //       setRawAiResponse('');
// // //     }
// // //   };

// // //   const openCamera = async () => {
// // //     try {
// // //       const s = await navigator.mediaDevices.getUserMedia({ video: true });
// // //       setStream(s);
// // //       if (videoRef.current) videoRef.current.srcObject = s;
// // //       document.getElementById('camera_modal').showModal();
// // //     } catch (err) {
// // //       console.error('Camera error', err);
// // //       setMessage('❌ Camera access denied.');
// // //     }
// // //   };

// // //   const capturePhoto = () => {
// // //     const video = videoRef.current;
// // //     const canvas = canvasRef.current;
// // //     if (video && canvas) {
// // //       canvas.width = video.videoWidth;
// // //       canvas.height = video.videoHeight;
// // //       const ctx = canvas.getContext('2d');
// // //       ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
// // //       canvas.toBlob((blob) => {
// // //         const f = new File([blob], 'capture.jpg', { type: 'image/jpeg' });
// // //         setSelectedFile(f);
// // //         setPreviewUrl(URL.createObjectURL(f));
// // //         closeCamera();
// // //       }, 'image/jpeg');
// // //     }
// // //   };

// // //   const closeCamera = () => {
// // //     if (stream) stream.getTracks().forEach(t => t.stop());
// // //     setStream(null);
// // //     document.getElementById('camera_modal').close();
// // //   };

// // //   const handleSubmit = async (event) => {
// // //     event.preventDefault();
// // //     if (!user) return setMessage('❌ Please log in to upload a ledger.');
// // //     if (!selectedFile) return setMessage('❌ Please select an image first!');

// // //     setIsLoading(true);
// // //     setMessage('');
// // //     setAiResult(null);
// // //     setRawAiResponse('');

// // //     const formData = new FormData();
// // //     formData.append('ledgerImage', selectedFile);
// // //     formData.append('uid', user?.uid || ''); // used by simple server (safe to include)
// // //     try {
// // //       const token = await user.getIdToken();
// // //       const response = await axios.post('http://localhost:5000/api/upload', formData, {
// // //         headers: {
// // //           'Content-Type': 'multipart/form-data',
// // //           'Authorization': `Bearer ${token}`
// // //         },
// // //         timeout: 120000 // increased timeout in case AI takes longer
// // //       });

// // //       setMessage(`✅ ${response.data.message}`);
// // //       setAiResult(response.data.history.aiResult || null);
// // //     } catch (error) {
// // //       console.error('Upload error', error);
// // //       const errData = error.response?.data;
// // //       const errorMsg = errData?.message || 'Error uploading file.';
// // //       setMessage(`❌ ${errorMsg}`);
// // //       if (errData?.rawResponse) {
// // //         setRawAiResponse(errData.rawResponse);
// // //       }
// // //     } finally {
// // //       setIsLoading(false);
// // //     }
// // //   };

// // //   if (loading) {
// // //     return <div className="flex justify-center items-center h-48"><span className="loading loading-spinner loading-lg"></span></div>;
// // //   }

// // //   if (!user) {
// // //     return (
// // //       <div className="card w-full max-w-lg bg-base-100 shadow-xl mx-auto">
// // //         <div className="card-body items-center text-center">
// // //           <h2 className="card-title text-2xl">Upload Your Daily Ledger</h2>
// // //           <p className="my-4">You must be logged in to upload a ledger.</p>
// // //           <div className="card-actions">
// // //             <Link to="/login" className="btn btn-primary">Login to Continue</Link>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     );
// // //   }

// // //   return (
// // //     <>
// // //       <div className="card w-full max-w-lg bg-base-100 shadow-xl mx-auto">
// // //         <div className="card-body">
// // //           <h2 className="card-title text-2xl">Upload Your Daily Ledger</h2>
// // //           <p>Choose a photo or use your device's camera.</p>

// // //           <form onSubmit={handleSubmit} className="space-y-4 mt-4">
// // //             <div className="join w-full">
// // //               <input 
// // //                 type="file"
// // //                 className="file-input file-input-bordered file-input-primary join-item w-full"
// // //                 accept="image/*"
// // //                 onChange={handleFileChange}
// // //                 disabled={isLoading}
// // //               />
// // //               <button type="button" className="btn btn-secondary join-item" onClick={openCamera}>
// // //                 Use Camera
// // //               </button>
// // //             </div>

// // //             {previewUrl && (
// // //               <div className="mt-4 border-2 border-dashed rounded-lg p-4">
// // //                 <p className="font-semibold text-center mb-2">Image Preview:</p>
// // //                 <img src={previewUrl} alt="Ledger preview" className="rounded-lg w-full" />
// // //               </div>
// // //             )}

// // //             <div className="card-actions justify-end items-center">
// // //               {message && <p className={`font-semibold text-sm ${message.startsWith('✅') ? 'text-success' : 'text-error'}`}>{message}</p>}
// // //               <button type="submit" className="btn btn-primary" disabled={!selectedFile || isLoading}>
// // //                 {isLoading ? <><span className="loading loading-spinner"></span> Processing...</> : 'Digitize Ledger'}
// // //               </button>
// // //             </div>
// // //           </form>
// // //         </div>
// // //       </div>

// // //       {aiResult && Array.isArray(aiResult) && (
// // //         <div className="card w-full max-w-lg bg-base-100 shadow-xl mx-auto mt-6">
// // //           <div className="card-body">
// // //             <h2 className="card-title">Digitized Ledger Results</h2>
// // //             <div className="overflow-x-auto">
// // //               <table className="table">
// // //                 <thead>
// // //                   <tr><th>Item Name</th><th>Quantity</th><th>Price</th></tr>
// // //                 </thead>
// // //                 <tbody>
// // //                   {aiResult.map((row, idx) => (
// // //                     <tr key={idx}>
// // //                       <td>{row.itemName ?? 'N/A'}</td>
// // //                       <td>{row.quantity ?? 'N/A'}</td>
// // //                       <td>{row.price ?? 'N/A'}</td>
// // //                     </tr>
// // //                   ))}
// // //                 </tbody>
// // //               </table>
// // //             </div>
// // //           </div>
// // //         </div>
// // //       )}

// // //       {rawAiResponse && (
// // //         <div className="card w-full max-w-lg bg-error text-error-content shadow-xl mx-auto mt-6">
// // //           <div className="card-body">
// // //             <h2 className="card-title">AI Response Error</h2>
// // //             <p>The AI returned data that could not be parsed. Raw response shown below:</p>
// // //             <pre className="bg-base-100 text-base-content p-4 rounded-md mt-2 whitespace-pre-wrap">
// // //               <code>{rawAiResponse}</code>
// // //             </pre>
// // //           </div>
// // //         </div>
// // //       )}

// // //       <dialog id="camera_modal" className="modal">
// // //         <div className="modal-box">
// // //           <h3 className="font-bold text-lg">Camera</h3>
// // //           {stream && <video ref={videoRef} autoPlay className="w-full rounded-lg"></video>}
// // //           <div className="modal-action">
// // //             <button className="btn btn-primary" onClick={capturePhoto}>Take Picture</button>
// // //             <button className="btn" onClick={closeCamera}>Close</button>
// // //           </div>
// // //         </div>
// // //         <canvas ref={canvasRef} style={{ display: 'none' }}></canvas>
// // //       </dialog>
// // //     </>
// // //   );
// // // };

// // // export default LedgerUpload;


// import React, { useState, useEffect, useRef } from "react";
// import axios from "axios";
// import { useAuth } from "../contexts/AuthContext";
// import { Link } from "react-router-dom";
// import { Upload, Camera } from "lucide-react";
// import Swal from "sweetalert2";

// const LedgerUpload = () => {
//   const { user, loading } = useAuth();
//   const [selectedFile, setSelectedFile] = useState(null);
//   const [previewUrl, setPreviewUrl] = useState("");
//   const [message, setMessage] = useState("");
//   const [isLoading, setIsLoading] = useState(false);

//   const [historyEntry, setHistoryEntry] = useState(null);
//   const [rawAiResponse, setRawAiResponse] = useState("");
//   const [isSaved, setIsSaved] = useState(false);

//   const [stream, setStream] = useState(null);
//   const [cameraOpen, setCameraOpen] = useState(false);
//   const videoRef = useRef(null);
//   const canvasRef = useRef(null);

//   useEffect(() => {
//     return () => stopStream();
//   }, []);

//   // --- Reset results ---
//   const resetResults = () => {
//     setMessage("");
//     setHistoryEntry(null);
//     setRawAiResponse("");
//     setIsSaved(false);
//   };

//   // --- File Upload ---
//   const handleFileChange = (event) => {
//     const file = event.target.files?.[0];
//     if (file) {
//       setSelectedFile(file);
//       setPreviewUrl(URL.createObjectURL(file));
//       resetResults();
//     }
//   };

//   // --- Camera Functions ---
//   const stopStream = () => {
//     if (stream) {
//       stream.getTracks().forEach((t) => t.stop());
//       setStream(null);
//     }
//     if (videoRef.current) {
//       videoRef.current.srcObject = null;
//     }
//   };

//   const openCamera = async () => {
//     resetResults();
//     try {
//       setCameraOpen(true);
//       const s = await navigator.mediaDevices.getUserMedia({
//         video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } },
//         audio: false,
//       });
//       setStream(s);
//       if (videoRef.current) {
//         videoRef.current.srcObject = s;
//         videoRef.current.muted = true;
//         videoRef.current.playsInline = true;
//         await videoRef.current.play().catch(() => { });
//       }
//     } catch (err) {
//       console.error("Camera error", err);
//       setMessage("❌ Camera access denied or unavailable. Use HTTPS or allow permissions.");
//       stopStream();
//       setCameraOpen(false);
//     }
//   };

//   const capturePhoto = () => {
//     const video = videoRef.current;
//     const canvas = canvasRef.current;
//     if (!video || !canvas) return;

//     canvas.width = video.videoWidth;
//     canvas.height = video.videoHeight;
//     const ctx = canvas.getContext("2d");
//     ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

//     canvas.toBlob((blob) => {
//       if (!blob) return;
//       const file = new File([blob], `capture_${Date.now()}.jpg`, { type: "image/jpeg" });
//       setSelectedFile(file);
//       setPreviewUrl(URL.createObjectURL(file));
//       setMessage("✅ Photo captured. You can now upload.");
//       closeCamera();
//     }, "image/jpeg", 0.92);
//   };

//   const closeCamera = () => {
//     stopStream();
//     setCameraOpen(false);
//   };

//   // --- Submit for AI Processing ---
//   const handleSubmit = async (event) => {
//     event.preventDefault();
//     if (!user) return setMessage("❌ Please log in to upload a ledger.");
//     if (!selectedFile) return setMessage("❌ Please select an image first!");

//     setIsLoading(true);
//     resetResults();

//     const formData = new FormData();
//     formData.append("ledgerImage", selectedFile);
//     formData.append("uid", user.uid);

//     try {
//       const token = await user.getIdToken();
//       const response = await axios.post("http://localhost:5000/api/upload", formData, {
//         headers: { "Content-Type": "multipart/form-data", Authorization: `Bearer ${token}` },
//         timeout: 120000,
//       });

//       setMessage(`✅ ${response.data.message}`);
//       setHistoryEntry(response.data.history || null);
//     } catch (error) {
//       console.error("Upload error", error);
//       const errData = error.response?.data;
//       setMessage(errData?.message || error.message || "Error uploading file.");
//       if (errData?.rawResponse) setRawAiResponse(errData.rawResponse);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // --- Edit Table Functions ---
//   const handleTableEdit = (e, index) => {
//     const { name, value } = e.target;
//     const updatedRows = [...historyEntry.aiResult];
//     updatedRows[index][name] = value;
//     setHistoryEntry({ ...historyEntry, aiResult: updatedRows });
//     setIsSaved(false);
//   };

//   const addRow = () => {
//     setHistoryEntry({ ...historyEntry, aiResult: [...historyEntry.aiResult, { itemName: '', quantity: '', price: '' }] });
//     setIsSaved(false);
//   };

//   const deleteRow = (index) => {
//     const filtered = historyEntry.aiResult.filter((_, i) => i !== index);
//     setHistoryEntry({ ...historyEntry, aiResult: filtered });
//     setIsSaved(false);
//   };

//   const handleSaveChanges = async () => {
//     if (!historyEntry) return;
//     setIsLoading(true);
//     setMessage('');
//     try {
//       await axios.put(`http://localhost:5000/api/history/${historyEntry._id}`, {
//         uid: user.uid,
//         aiResult: historyEntry.aiResult,
//       });
//       setMessage('✅ Corrections saved successfully!');
//       setIsSaved(true);
//       Swal.fire({
//         icon: 'success',
//         title: 'Saved!',
//         text: 'Your corrections have been saved successfully.',
//         confirmButtonColor: '#3085d6',
//       });
//     } catch (err) {
//       console.error(err);
//       setMessage('❌ Failed to save changes.');
//       Swal.fire({
//         icon: 'error',
//         title: 'Oops...',
//         text: 'Something went wrong while saving!',
//         confirmButtonColor: '#d33',
//       });
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const totalPrice = historyEntry?.aiResult?.reduce((acc, row) => {
//     const q = parseFloat(row.quantity) || 0;
//     const p = parseFloat(row.price) || 0;
//     return acc + q * p;
//   }, 0);

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-[60vh]">
//         <span className="loading loading-spinner loading-lg"></span>
//       </div>
//     );
//   }

//   if (!user) {
//     return (
//       <div className="text-center mt-10">
//         <p>Please log in to use the ledger upload feature.</p>
//         <Link to="/login" className="btn btn-primary mt-4">
//           Go to Login
//         </Link>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full max-w-4xl mx-auto space-y-6 mt-6">
//       {/* Upload & Camera */}
//       <div className="grid md:grid-cols-2 gap-6">
//         <div
//           onClick={openCamera}
//           className="cursor-pointer border rounded-xl p-6 flex flex-col items-center justify-center bg-white shadow hover:shadow-lg transition"
//         >
//           <Camera className="w-10 h-10 text-green-600 mb-3" />
//           <h3 className="text-lg font-semibold">📷 Scan with Camera</h3>
//           <p className="text-sm text-gray-500 mt-1">Take a picture of your ledger instantly</p>
//         </div>

//         <label
//           htmlFor="file-upload"
//           className="cursor-pointer border rounded-xl p-6 flex flex-col items-center justify-center bg-white shadow hover:shadow-lg transition"
//         >
//           <Upload className="w-10 h-10 text-blue-600 mb-3" />
//           <h3 className="text-lg font-semibold">⬆ Upload an Image</h3>
//           <p className="text-sm text-gray-500 mt-1">Select a ledger photo from your device</p>
//           <input id="file-upload" type="file" accept="image/*" className="hidden" onChange={handleFileChange} disabled={isLoading} />
//         </label>
//       </div>

//       {/* Preview */}
//       {previewUrl && (
//         <div className="border-2 border-dashed rounded-lg p-4 bg-white">
//           <p className="font-semibold text-center mb-2">📋 Image Preview</p>
//           <img src={previewUrl} alt="Ledger preview" className="rounded-lg w-full" />
//         </div>
//       )}

//       {/* Submit Button */}
//       {selectedFile && (
//         <div className="text-right">
//           {message && (
//             <p className={`mb-2 font-semibold text-sm ${message.startsWith("✅") ? "text-green-600" : "text-red-600"}`}>
//               {message}
//             </p>
//           )}
//           <button onClick={handleSubmit} disabled={isLoading} className="btn btn-primary">
//             {isLoading ? <span className="loading loading-spinner"></span> : "Digitize Ledger"}
//           </button>
//         </div>
//       )}

//       {/* AI Results Table */}
//       {historyEntry && Array.isArray(historyEntry.aiResult) && (
//         <div className="card w-full max-w-3xl bg-base-100 shadow-xl mx-auto mt-6">
//           <div className="card-body">
//             <h2 className="card-title">Digitized Ledger Results</h2>
//             <p>Review and edit the results below if needed.</p>
//             <div className="overflow-x-auto">
//               <table className="table">
//                 <thead>
//                   <tr>
//                     <th>Item Name</th>
//                     <th>Quantity</th>
//                     <th>Price</th>
//                     <th>Action</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {historyEntry.aiResult.map((item, index) => (
//                     <tr key={index}>
//                       <td>
//                         <input type="text" name="itemName" value={item.itemName || ''} onChange={(e) => handleTableEdit(e, index)} className="input input-bordered w-full" />
//                       </td>
//                       <td>
//                         <input type="number" name="quantity" value={item.quantity || ''} onChange={(e) => handleTableEdit(e, index)} className="input input-bordered w-full" />
//                       </td>
//                       <td>
//                         <input type="number" name="price" value={item.price || ''} onChange={(e) => handleTableEdit(e, index)} className="input input-bordered w-full" />
//                       </td>
//                       <td>
//                         <button onClick={() => deleteRow(index)} className="btn btn-xs btn-error">Delete</button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//                 <tfoot>
//                   <tr className="font-bold">
//                     <td colSpan="2" className="text-right">Total:</td>
//                     <td colSpan="2">৳{totalPrice?.toFixed(2)}</td>
//                   </tr>
//                 </tfoot>
//               </table>
//             </div>
//             <div className="card-actions justify-between mt-4">
//               <button onClick={addRow} className="btn btn-secondary">Add Row</button>
//               <button onClick={handleSaveChanges} className="btn btn-primary" disabled={isLoading || isSaved}>
//                 {isLoading ? 'Saving...' : isSaved ? 'Saved' : 'Save Corrections'}
//               </button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* AI Raw Error */}
//       {rawAiResponse && (
//         <div className="card w-full bg-error text-error-content shadow-xl mt-6">
//           <div className="card-body">
//             <h2 className="card-title">AI Response Error</h2>
//             <p>The AI returned data that could not be parsed. Raw response shown below:</p>
//             <pre className="bg-base-100 text-base-content p-4 rounded-md mt-2 whitespace-pre-wrap">
//               <code>{rawAiResponse}</code>
//             </pre>
//           </div>
//         </div>
//       )}

//       {/* Camera Modal */}
//       {cameraOpen && (
//         <dialog open className="modal">
//           <div className="modal-box">
//             <h3 className="font-bold text-lg">Camera</h3>
//             <div className="w-full h-64 bg-black rounded-lg overflow-hidden">
//               <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
//             </div>
//             <div className="modal-action">
//               <button className="btn btn-primary" onClick={capturePhoto}>Take Picture</button>
//               <button className="btn" onClick={closeCamera}>Close</button>
//             </div>
//           </div>
//           <canvas ref={canvasRef} style={{ display: 'none' }} />
//         </dialog>
//       )}
//     </div>
//   );
// };

// export default LedgerUpload;



// // src/components/LedgerUpload.jsx
// // import React, { useState, useRef, useEffect } from 'react';
// // import axios from 'axios';
// // import { useAuth } from '../contexts/AuthContext';
// // import { Link } from 'react-router-dom';

// // const LedgerUpload = () => {
// //   const { user, loading } = useAuth();

// //   const [selectedFile, setSelectedFile] = useState(null);
// //   const [previewUrl, setPreviewUrl] = useState('');
// //   const [message, setMessage] = useState('');
// //   const [isLoading, setIsLoading] = useState(false);
// //   const [aiResult, setAiResult] = useState(null);
// //   const [rawAiResponse, setRawAiResponse] = useState('');

// //   // Camera states
// //   const [stream, setStream] = useState(null);
// //   const [cameraOpen, setCameraOpen] = useState(false);
// //   const videoRef = useRef(null);
// //   const canvasRef = useRef(null);

// //   useEffect(() => {
// //     return () => stopStream(); // cleanup on unmount
// //     // eslint-disable-next-line react-hooks/exhaustive-deps
// //   }, []);

// //   const handleFileChange = (event) => {
// //     const file = event.target.files?.[0];
// //     if (file) {
// //       setSelectedFile(file);
// //       setPreviewUrl(URL.createObjectURL(file));
// //       resetResults();
// //     }
// //   };

// //   const resetResults = () => {
// //     setMessage('');
// //     setAiResult(null);
// //     setRawAiResponse('');
// //   };

// //   const stopStream = () => {
// //     if (stream) {
// //       stream.getTracks().forEach((t) => t.stop());
// //       setStream(null);
// //     }
// //     if (videoRef.current) {
// //       try {
// //         videoRef.current.srcObject = null;
// //       } catch { /* ignore */ }
// //     }
// //   };

// //   const openCamera = async () => {
// //     resetResults();
// //     try {
// //       setCameraOpen(true);
// //       const s = await navigator.mediaDevices.getUserMedia({
// //         video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
// //         audio: false
// //       });
// //       setStream(s);
// //       if (videoRef.current) {
// //         videoRef.current.srcObject = s;
// //         videoRef.current.muted = true;
// //         videoRef.current.playsInline = true;
// //         await videoRef.current.play().catch(() => { });
// //       }
// //     } catch (err) {
// //       console.error('Camera error', err);
// //       setMessage('❌ Camera access denied or unavailable. Use HTTPS or allow permissions.');
// //       stopStream();
// //       setCameraOpen(false);
// //     }
// //   };

// //   const capturePhoto = () => {
// //     const video = videoRef.current;
// //     const canvas = canvasRef.current;
// //     if (!video || !canvas) return;

// //     canvas.width = video.videoWidth;
// //     canvas.height = video.videoHeight;
// //     const ctx = canvas.getContext('2d');
// //     ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

// //     canvas.toBlob((blob) => {
// //       if (!blob) return;
// //       const file = new File([blob], `capture_${Date.now()}.jpg`, { type: 'image/jpeg' });
// //       setSelectedFile(file);
// //       setPreviewUrl(URL.createObjectURL(file));
// //       setMessage('✅ Photo captured. You can now upload.');
// //       closeCamera();
// //     }, 'image/jpeg', 0.92);
// //   };

// //   const closeCamera = () => {
// //     stopStream();
// //     setCameraOpen(false);
// //   };

// //   const handleSubmit = async (event) => {
// //     event.preventDefault();
// //     if (!user) return setMessage('❌ Please log in to upload a ledger.');
// //     if (!selectedFile) return setMessage('❌ Please select an image first!');

// //     setIsLoading(true);
// //     resetResults();

// //     const formData = new FormData();
// //     formData.append('ledgerImage', selectedFile);
// //     formData.append('uid', user?.uid || '');

// //     try {
// //       const response = await axios.post('http://localhost:5000/api/upload', formData, {
// //         headers: { 'Content-Type': 'multipart/form-data' },
// //         timeout: 120000
// //       });

// //       setMessage(`✅ ${response.data.message}`);
// //       setAiResult(response.data.history?.aiResult || null);
// //     } catch (error) {
// //       console.error('Upload error', error);
// //       const errData = error.response?.data;
// //       const errorMsg = errData?.message || error.message || 'Error uploading file.';
// //       setMessage(`❌ ${errorMsg}`);
// //       if (errData?.rawResponse) setRawAiResponse(errData.rawResponse);
// //     } finally {
// //       setIsLoading(false);
// //     }
// //   };

// //   if (loading) {
// //     return <div className="flex justify-center items-center h-48"><span className="loading loading-spinner loading-lg"></span></div>;
// //   }

// //   if (!user) {
// //     return (
// //       <div className="card w-full max-w-lg bg-base-100 shadow-xl mx-auto">
// //         <div className="card-body items-center text-center">
// //           <h2 className="card-title text-2xl">Upload Your Daily Ledger</h2>
// //           <p className="my-4">You must be logged in to upload a ledger.</p>
// //           <div className="card-actions">
// //             <Link to="/login" className="btn btn-primary">Login to Continue</Link>
// //           </div>
// //         </div>
// //       </div>
// //     );
// //   }

// //   return (
// //     <>
// //       {/* Upload Card */}
// //       <div className="card w-full max-w-lg bg-base-100 shadow-xl mx-auto">
// //         <div className="card-body">
// //           <h2 className="card-title text-2xl">Upload Your Daily Ledger</h2>
// //           <p>Choose a photo or use your device's camera.</p>

// //           <form onSubmit={handleSubmit} className="space-y-4 mt-4">
// //             <div className="join w-full">
// //               <input
// //                 type="file"
// //                 className="file-input file-input-bordered file-input-primary join-item w-full"
// //                 accept="image/*"
// //                 onChange={handleFileChange}
// //                 disabled={isLoading}
// //               />
// //               <button type="button" className="btn btn-secondary join-item" onClick={openCamera}>
// //                 Use Camera
// //               </button>
// //             </div>

// //             {previewUrl && (
// //               <div className="mt-4 border-2 border-dashed rounded-lg p-4">
// //                 <p className="font-semibold text-center mb-2">Image Preview:</p>
// //                 <img src={previewUrl} alt="Ledger preview" className="rounded-lg w-full" />
// //               </div>
// //             )}

// //             <div className="card-actions justify-end items-center">
// //               {message && <p className={`font-semibold text-sm ${message.startsWith('✅') ? 'text-success' : 'text-error'}`}>{message}</p>}
// //               <button type="submit" className="btn btn-primary" disabled={!selectedFile || isLoading}>
// //                 {isLoading ? <><span className="loading loading-spinner"></span> Processing...</> : 'Digitize Ledger'}
// //               </button>
// //             </div>
// //           </form>
// //         </div>
// //       </div>

// //       {/* AI Result Table */}
// //       {aiResult && Array.isArray(aiResult) && (
// //         <div className="card w-full max-w-lg bg-base-100 shadow-xl mx-auto mt-6">
// //           <div className="card-body">
// //             <h2 className="card-title">Digitized Ledger Results</h2>
// //             <div className="overflow-x-auto">
// //               <table className="table">
// //                 <thead>
// //                   <tr><th>Item Name</th><th>Quantity</th><th>Price</th></tr>
// //                 </thead>
// //                 <tbody>
// //                   {aiResult.map((row, idx) => (
// //                     <tr key={idx}>
// //                       <td>{row.itemName ?? 'N/A'}</td>
// //                       <td>{row.quantity ?? 'N/A'}</td>
// //                       <td>{row.price ?? 'N/A'}</td>
// //                     </tr>
// //                   ))}
// //                 </tbody>
// //               </table>
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //       {/* Raw AI Response Fallback */}
// //       {rawAiResponse && (
// //         <div className="card w-full max-w-lg bg-error text-error-content shadow-xl mx-auto mt-6">
// //           <div className="card-body">
// //             <h2 className="card-title">AI Response Error</h2>
// //             <pre className="bg-base-100 text-base-content p-4 rounded-md mt-2 whitespace-pre-wrap">
// //               <code>{rawAiResponse}</code>
// //             </pre>
// //           </div>
// //         </div>
// //       )}

// //       {/* Camera Modal */}
// //       {cameraOpen && (
// //         <dialog open className="modal">
// //           <div className="modal-box">
// //             <h3 className="font-bold text-lg">Camera</h3>
// //             <div className="w-full h-64 bg-black rounded-lg overflow-hidden">
// //               <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
// //             </div>
// //             <div className="modal-action">
// //               <button className="btn btn-primary" onClick={capturePhoto}>Take Picture</button>
// //               <button className="btn" onClick={closeCamera}>Close</button>
// //             </div>
// //           </div>
// //           <canvas ref={canvasRef} style={{ display: 'none' }} />
// //         </dialog>
// //       )}
// //     </>
// //   );
// // };

// // export default LedgerUpload;

// src/components/LedgerUpload.jsx
import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';

const LedgerUpload = () => {
  const { user, loading } = useAuth();

  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const [historyEntry, setHistoryEntry] = useState(null);
  const [rawAiResponse, setRawAiResponse] = useState('');

  // Camera states
  const [stream, setStream] = useState(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  // 👇 NEW: credit sale + customers state
  const [customers, setCustomers] = useState([]);
  const [isCredit, setIsCredit] = useState(false);
  const [selectedCustomerId, setSelectedCustomerId] = useState('');

  useEffect(() => {
    return () => stopStream();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 👇 NEW: Fetch customers for logged-in user
  useEffect(() => {
    const fetchCustomers = async () => {
      if (!user) return;
      try {
        const response = await axios.get('http://localhost:5000/api/customers', {
          params: { uid: user.uid }
        });
        setCustomers(response.data);
      } catch (err) {
        console.error("Failed to fetch customers", err);
      }
    };
    fetchCustomers();
  }, [user]);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setMessage('');
      setHistoryEntry(null);
      setRawAiResponse('');
    }
  };

  const stopStream = () => {
    if (stream) {
      stream.getTracks().forEach((t) => t.stop());
      setStream(null);
    }
    if (videoRef.current) {
      try {
        videoRef.current.srcObject = null;
      } catch {
        /* ignore */
      }
    }
  };

  const openCamera = async () => {
    setMessage('');
    setHistoryEntry(null);
    setRawAiResponse('');

    try {
      setCameraOpen(true);
      const constraints = {
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: false,
      };

      const s = await navigator.mediaDevices.getUserMedia(constraints);
      setStream(s);

      if (videoRef.current) {
        videoRef.current.srcObject = s;
        videoRef.current.muted = true;
        videoRef.current.playsInline = true;
        try {
          await videoRef.current.play();
        } catch {
          await new Promise((resolve) => {
            const onLoaded = () => {
              videoRef.current.removeEventListener('loadedmetadata', onLoaded);
              resolve();
            };
            videoRef.current.addEventListener('loadedmetadata', onLoaded);
          });
          try {
            videoRef.current.play();
          } catch {
            /* ignore */
          }
        }
      }
    } catch (err) {
      console.error('Camera error', err);
      setMessage(
        '❌ Camera access denied or not available. Make sure your browser has permission and you are on HTTPS or localhost.'
      );
      stopStream();
      setCameraOpen(false);
    }
  };

  const capturePhoto = async () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) {
      setMessage('❌ Camera not initialized.');
      return;
    }

    if (!video.videoWidth || !video.videoHeight) {
      await new Promise((resolve, reject) => {
        let timeout = setTimeout(() => reject(new Error('camera timeout')), 3000);
        const onMeta = () => {
          clearTimeout(timeout);
          video.removeEventListener('loadedmetadata', onMeta);
          resolve();
        };
        video.addEventListener('loadedmetadata', onMeta);
      }).catch((err) => console.warn('Video metadata not ready', err));
    }

    if (!video.videoWidth || !video.videoHeight) {
      setMessage('❌ Camera still not ready. Try again.');
      return;
    }

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob((blob) => {
      if (!blob) {
        setMessage('❌ Failed to capture image.');
        return;
      }
      const file = new File([blob], `capture_${Date.now()}.jpg`, { type: 'image/jpeg' });
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setMessage('✅ Photo captured. You can now upload.');
      closeCamera();
    }, 'image/jpeg', 0.92);
  };

  const closeCamera = () => {
    stopStream();
    setCameraOpen(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!user) return setMessage('❌ Please log in to upload a ledger.');
    if (!selectedFile) return setMessage('❌ Please select an image first!');
    if (isCredit && !selectedCustomerId) return setMessage('❌ Please select a customer for the credit sale.');

    setIsLoading(true);
    setMessage('');
    setHistoryEntry(null);
    setRawAiResponse('');

    const formData = new FormData();
    formData.append('ledgerImage', selectedFile);
    formData.append('uid', user?.uid || '');
    if (isCredit) {
      formData.append('isCreditSale', 'true');
      formData.append('customerId', selectedCustomerId);
    }

    try {
      const response = await axios.post('http://localhost:5000/api/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        timeout: 120000,
      });

      setMessage(`✅ ${response.data.message}`);
      setHistoryEntry(response.data.history);
    } catch (error) {
      console.error('Upload error', error);
      const errData = error.response?.data;
      const errorMsg = errData?.message || error.message || 'Error uploading file.';
      setMessage(`❌ ${errorMsg}`);
      if (errData?.rawResponse) {
        setRawAiResponse(errData.rawResponse);
      }
    } finally {
      setIsLoading(false);
    }
  };

  // --- Editable Table Handlers ---
  const handleTableEdit = (e, index) => {
    const { name, value } = e.target;
    const updatedRows = [...historyEntry.aiResult];
    updatedRows[index][name] = value;
    setHistoryEntry({ ...historyEntry, aiResult: updatedRows });
  };

  const addRow = () => {
    const newRow = { itemName: '', quantity: '', price: '' };
    setHistoryEntry({ ...historyEntry, aiResult: [...historyEntry.aiResult, newRow] });
  };

  const deleteRow = (index) => {
    const filteredRows = historyEntry.aiResult.filter((_, i) => i !== index);
    setHistoryEntry({ ...historyEntry, aiResult: filteredRows });
  };

  const handleSaveChanges = async () => {
    if (!historyEntry) return;
    setIsLoading(true);
    setMessage('');
    try {
      await axios.put(`http://localhost:5000/api/history/${historyEntry._id}`, {
        uid: user.uid,
        aiResult: historyEntry.aiResult,
      });
      setMessage('✅ Corrections saved successfully!');
    } catch (error) {
      setMessage('❌ Failed to save changes.');
      console.error('Save changes error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-48">
        <span className="loading loading-spinner loading-lg"></span>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="card w-full max-w-lg bg-base-100 shadow-xl mx-auto">
        <div className="card-body items-center text-center">
          <h2 className="card-title text-2xl">Upload Your Daily Ledger</h2>
          <p className="my-4">You must be logged in to upload a ledger.</p>
          <div className="card-actions">
            <Link to="/login" className="btn btn-primary">
              Login to Continue
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Upload Form */}
      <div className="card w-full max-w-lg bg-base-100 shadow-xl mx-auto">
        <div className="card-body">
          <h2 className="card-title text-2xl">Upload Your Daily Ledger</h2>
          <p>Choose a photo or use your device's camera.</p>

          <form onSubmit={handleSubmit} className="space-y-4 mt-4">
            <div className="join w-full">
              <input
                type="file"
                className="file-input file-input-bordered file-input-primary join-item w-full"
                accept="image/*"
                onChange={handleFileChange}
                disabled={isLoading}
              />
              <button type="button" className="btn btn-secondary join-item" onClick={openCamera}>
                Use Camera
              </button>
            </div>

            {/* 👇 NEW: Credit Sale Toggle + Customer Dropdown */}
            <div className="form-control">
              <label className="label cursor-pointer">
                <span className="label-text font-semibold">Credit Sale (বাকি)</span>
                <input
                  type="checkbox"
                  className="toggle toggle-primary"
                  checked={isCredit}
                  onChange={(e) => setIsCredit(e.target.checked)}
                />
              </label>
            </div>

            {isCredit && (
              <div className="form-control">
                <label className="label"><span className="label-text">Select Customer</span></label>
                <select
                  className="select select-bordered"
                  value={selectedCustomerId}
                  onChange={(e) => setSelectedCustomerId(e.target.value)}
                  required
                >
                  <option value="" disabled>Select a customer</option>
                  {customers.map(customer => (
                    <option key={customer._id} value={customer._id}>
                      {customer.name} ({customer.phone || 'no phone'})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {previewUrl && (
              <div className="mt-4 border-2 border-dashed rounded-lg p-4">
                <p className="font-semibold text-center mb-2">Image Preview:</p>
                <img src={previewUrl} alt="Ledger preview" className="rounded-lg w-full" />
              </div>
            )}

            <div className="card-actions justify-end items-center">
              {message && (
                <p
                  className={`font-semibold text-sm ${message.startsWith('✅') ? 'text-success' : 'text-error'
                    }`}
                >
                  {message}
                </p>
              )}
              <button type="submit" className="btn btn-primary" disabled={!selectedFile || isLoading}>
                {isLoading ? (
                  <>
                    <span className="loading loading-spinner"></span> Processing...
                  </>
                ) : (
                  'Digitize Ledger'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Editable Table */}
      {historyEntry && Array.isArray(historyEntry.aiResult) && (
        <div className="card w-full max-w-lg bg-base-100 shadow-xl mx-auto mt-6">
          <div className="card-body">
            <h2 className="card-title">Digitized Ledger Results</h2>
            <p>Review and edit the results below if needed.</p>
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th>Item Name</th>
                    <th>Quantity</th>
                    <th>Price</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {historyEntry.aiResult.map((item, index) => (
                    <tr key={index}>
                      <td>
                        <input
                          type="text"
                          name="itemName"
                          value={item.itemName || ''}
                          onChange={(e) => handleTableEdit(e, index)}
                          className="input input-bordered w-full"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          name="quantity"
                          value={item.quantity || ''}
                          onChange={(e) => handleTableEdit(e, index)}
                          className="input input-bordered w-full"
                        />
                      </td>
                      <td>
                        <input
                          type="number"
                          name="price"
                          value={item.price || ''}
                          onChange={(e) => handleTableEdit(e, index)}
                          className="input input-bordered w-full"
                        />
                      </td>
                      <td>
                        <button onClick={() => deleteRow(index)} className="btn btn-xs btn-error">
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="card-actions justify-between mt-4">
              <button onClick={addRow} className="btn btn-secondary">
                Add Row
              </button>
              <button onClick={handleSaveChanges} className="btn btn-primary" disabled={isLoading}>
                {isLoading ? 'Saving...' : 'Save Corrections'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Raw AI Response if parse error */}
      {rawAiResponse && (
        <div className="card w-full max-w-lg bg-error text-error-content shadow-xl mx-auto mt-6">
          <div className="card-body">
            <h2 className="card-title">AI Response Error</h2>
            <p>The AI returned data that could not be parsed. Raw response shown below:</p>
            <pre className="bg-base-100 text-base-content p-4 rounded-md mt-2 whitespace-pre-wrap">
              <code>{rawAiResponse}</code>
            </pre>
          </div>
        </div>
      )}

      {/* Camera Modal */}
      {cameraOpen && (
        <dialog open className="modal">
          <div className="modal-box">
            <h3 className="font-bold text-lg">Camera</h3>
            <div className="w-full h-64 bg-black rounded-lg overflow-hidden">
              <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
            </div>
            <div className="modal-action">
              <button className="btn btn-primary" onClick={capturePhoto}>
                Take Picture
              </button>
              <button className="btn" onClick={closeCamera}>
                Close
              </button>
            </div>
          </div>
          <canvas ref={canvasRef} style={{ display: 'none' }} />
        </dialog>
      )}
    </>
  );
};

export default LedgerUpload;
