import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100 flex flex-col items-center justify-center p-8">
      {/* Main title */}
      <motion.h1
        className="text-4xl md:text-5xl font-extrabold mb-6 text-indigo-700"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        About Smart Accountant
      </motion.h1>

      {/* App description */}
      <motion.p
        className="max-w-2xl text-center text-gray-700 mb-12 text-lg leading-relaxed"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        This application helps small shop owners in Bangladesh digitize their handwritten
        sales logs using the power of AI. Simply upload a photo of your ledger to get
        structured sales reports, product analytics, and business insights in plain Bengali.
      </motion.p>

      {/* Developers Section */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        {[
          {
            name: "Imtiaz Ahmed",
            role: "MERN Developer",
            desc: "CSE Student, BRAC University",
          },
          {
            name: "MD Saidul Islam Apu",
            role: "Web Developer",
            desc: "CSE Student, BRAC University",
          },
          {
            name: "MD Atik Shahriar",
            role: "Web Developer",
            desc: "CSE Student, BRAC University",
          },
        ].map((dev, index) => (
          <motion.div
            key={index}
            className="bg-white shadow-lg rounded-2xl p-6 flex flex-col items-center hover:shadow-xl hover:-translate-y-1 transition-transform duration-300"
            whileHover={{ scale: 1.03 }}
          >
            <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center mb-4 text-indigo-600 text-2xl font-bold">
              {dev.name.charAt(0)}
            </div>
            <h3 className="text-xl font-semibold text-indigo-700">{dev.name}</h3>
            <p className="text-gray-600">{dev.role}</p>
            <p className="text-gray-500 text-sm mt-2">{dev.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default About;
