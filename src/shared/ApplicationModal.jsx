import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import storage from '../utils/storage'

const QUESTIONS_DB = {
    'Frontend': [
        "What is your experience with React.js?",
        "How do you optimize website performance?"
    ],
    'Backend': [
        "Explain your experience with NodeJS and Express.",
        "How do you handle database security?"
    ],
    'Product': [
        "How do you prioritize features?",
        "Describe a product you improved."
    ],
    'Design': [
        "What is your design process?",
        "How do you handle feedback?"
    ],
    'Data': [
        "What tools do you use for data analysis?",
        "Explain a complex insight you derived."
    ],
    'default': [
        "Why are you interested in this role?",
        "What makes you a good fit for our team?"
    ]
}

const getQuestions = (title) => {
    const t = title.toLowerCase();
    if(t.includes('frontend') || t.includes('react') || t.includes('ui')) return QUESTIONS_DB['Frontend'];
    if(t.includes('backend') || t.includes('node') || t.includes('api')) return QUESTIONS_DB['Backend'];
    if(t.includes('product') || t.includes('manager')) return QUESTIONS_DB['Product'];
    if(t.includes('design') || t.includes('ux')) return QUESTIONS_DB['Design'];
    if(t.includes('data') || t.includes('analyst')) return QUESTIONS_DB['Data'];
    return QUESTIONS_DB['default'];
}

export default function ApplicationModal({ job, isOpen, onClose, onSuccess }) {
    const [step, setStep] = useState(1);
    const [answers, setAnswers] = useState({ q1: '', q2: '' });
    const [questions, setQuestions] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if(job) {
            setQuestions(getQuestions(job.title));
            setStep(1);
            setAnswers({ q1: '', q2: '' });
        }
    }, [job]);

    const handleSubmit = async () => {
        setIsSubmitting(true);
        const token = storage.getItem("byan:token");
        if (!token) {
            alert("Please login to apply!");
            setIsSubmitting(false);
            return;
        }

        try {
            const res = await fetch("http://localhost:5000/profile/apply", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({
                    jobId: job.id,
                    jobTitle: job.title,
                    company: job.company,
                    status: 'applied',
                    answers: answers 
                })
            });
            
            if (res.ok) {
                setStep(3); // Success
                setTimeout(() => {
                    onClose();
                    if(onSuccess) onSuccess(job.id);
                    setStep(1);
                }, 2000);
            } else {
                 const data = await res.json();
                 alert(data.error || "Failed to apply");
            }
        } catch (err) {
            console.error(err);
            alert("Something went wrong");
        } finally {
            setIsSubmitting(false);
        }
    }

    if (!isOpen || !job) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="bg-gray-900 border border-gray-800 w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh] relative"
            >
                {/* Decorative gradients */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-900/20 rounded-full blur-[80px] pointer-events-none -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-900/20 rounded-full blur-[80px] pointer-events-none translate-y-1/2 -translate-x-1/2"></div>

                {/* Header */}
                <div className="p-6 border-b border-gray-800 flex justify-between items-center bg-gray-900/50 backdrop-blur-sm z-10">
                    <div>
                        <h2 className="text-xl font-bold text-white">Apply to {job.company}</h2>
                        <p className="text-gray-400 text-sm">{job.title}</p>
                    </div>
                    <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-800">✕</button>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto custom-scrollbar relative z-10">
                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div 
                                key="step1"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div className="bg-gray-800/40 p-5 rounded-xl border border-gray-700/30">
                                    <h3 className="text-sm font-semibold text-cyan-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                                        <span>📝</span> Job Description
                                    </h3>
                                    <p className="text-gray-300 leading-relaxed text-sm">{job.about}</p>
                                </div>
                                
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-gray-800/40 p-4 rounded-xl border border-gray-700/30 hover:border-cyan-500/30 transition-colors">
                                        <span className="text-gray-500 text-xs block mb-1">Stipend</span>
                                        <span className="text-white font-medium text-lg">₹{job.stipend?.toLocaleString()}</span>
                                    </div>
                                    <div className="bg-gray-800/40 p-4 rounded-xl border border-gray-700/30 hover:border-cyan-500/30 transition-colors">
                                        <span className="text-gray-500 text-xs block mb-1">Location</span>
                                        <span className="text-white font-medium text-lg">{job.location} ({job.mode})</span>
                                    </div>
                                </div>

                                <div className="flex justify-end pt-4">
                                    <motion.button 
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => setStep(2)}
                                        className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white px-8 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-cyan-900/20"
                                    >
                                        Continue to Screening
                                    </motion.button>
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div 
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div className="mb-4">
                                    <h3 className="text-lg font-semibold text-white mb-1 flex items-center gap-2">
                                        <span>⚡</span> Screening Questions
                                    </h3>
                                    <p className="text-gray-400 text-sm">Please answer a few questions to help us evaluate your profile.</p>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-gray-300 text-sm font-medium mb-2">1. {questions[0]}</label>
                                        <textarea 
                                            value={answers.q1}
                                            onChange={(e) => setAnswers({...answers, q1: e.target.value})}
                                            className="w-full bg-gray-800/50 border border-gray-700 rounded-xl p-4 text-white focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 outline-none h-28 text-sm transition-all"
                                            placeholder="Type your answer here..."
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-gray-300 text-sm font-medium mb-2">2. {questions[1]}</label>
                                        <textarea 
                                            value={answers.q2}
                                            onChange={(e) => setAnswers({...answers, q2: e.target.value})}
                                            className="w-full bg-gray-800/50 border border-gray-700 rounded-xl p-4 text-white focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 outline-none h-28 text-sm transition-all"
                                            placeholder="Type your answer here..."
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-between pt-4">
                                    <button 
                                        onClick={() => setStep(1)}
                                        className="text-gray-400 hover:text-white font-medium px-4"
                                    >
                                        Back
                                    </button>
                                    <motion.button 
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={handleSubmit}
                                        disabled={!answers.q1 || !answers.q2 || isSubmitting}
                                        className={`bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-green-900/20 ${(!answers.q1 || !answers.q2) ? 'opacity-50 cursor-not-allowed grayscale' : ''}`}
                                    >
                                        {isSubmitting ? 'Submitting...' : 'Submit Application'}
                                    </motion.button>
                                </div>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div 
                                key="step3"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex flex-col items-center justify-center py-12 text-center"
                            >
                                <motion.div 
                                    initial={{ scale: 0, rotate: -180 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                                    className="w-24 h-24 bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-full flex items-center justify-center text-5xl mb-6 shadow-xl shadow-green-900/30"
                                >
                                    ✓
                                </motion.div>
                                <motion.h3 
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2 }}
                                    className="text-3xl font-bold text-white mb-3"
                                >
                                    Application Sent!
                                </motion.h3>
                                <motion.p 
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.3 }}
                                    className="text-gray-400 max-w-sm"
                                >
                                    Good luck! You can track your status in the dashboard.
                                </motion.p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </div>
    )
}
