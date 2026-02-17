import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import TemplateSelectPage from "./TemplateSelectPage";
import ResumeForm from "./ResumeForm";
import ResumePreview from "./ResumePreview";

export default function ResumeBuilderPage() {

  // Selected template
  const [template, setTemplate] = useState(null);
  const [mode, setMode] = useState(null); // null | "new" | "upload"
  const [uploading, setUploading] = useState(false);
  const resumeRef = useRef(null);

  // Resume data state
  const [formData, setFormData] = useState({
    personal: {
      name: "",
      email: "",
      phone: "",
      location: "",
      linkedin: "",
      github: "",
      portfolio: ""
    },
    summary: "",
    education: [],
    experience: [],
    leadership: [],
    projects: [],
    research: [],
    certifications: [],
    skills: [],
  });

  const handleResumeUpload = async (file) => {
    if (!file) return;
    try {
      setUploading(true);
      const form = new FormData();
      form.append("file", file);

      const res = await fetch("http://localhost:5000/upload-resume-extract", {
        method: "POST",
        body: form,
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Could not read resume file.");
        return;
      }

      const raw = (data.text || "").replace(/\r\n/g, "\n");
      const lines = raw.split("\n").map((l) => l.trim()).filter(Boolean);
      const summary = lines.slice(0, 4).join(" ");

      setFormData((prev) => ({
        ...prev,
        summary: summary || prev.summary,
      }));

      setMode("new");
    } catch (err) {
      console.error(err);
      alert("Failed to process resume file.");
    } finally {
      setUploading(false);
    }
  };

  // STEP 1 → template selection
  if (!template) return <TemplateSelectPage setTemplate={setTemplate} />;

  // STEP 2 → choose start mode (new / upload)
  if (!mode) {
    return (
      <div className="min-h-screen text-white p-6 flex flex-col bg-gradient-to-br from-black via-[#1f0a10] to-black">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-xs tracking-[0.2em] uppercase text-red-400">Resume</p>
            <h1 className="text-3xl font-bold mt-1">
              How would you like to build your resume?
            </h1>
          </div>
          <button
            onClick={() => setTemplate(null)}
            className="px-4 py-2 bg-black/60 border border-red-500/60 rounded-lg text-sm hover:bg-red-600/10 transition"
          >
            ← Change template
          </button>
        </div>

        <div className="flex-1 flex items-center justify-center">
          <div className="grid gap-6 md:grid-cols-2 w-full max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="bg-black/70 border border-red-500/50 rounded-2xl p-6 flex flex-col items-start gap-3 shadow-[0_0_30px_rgba(248,113,113,0.35)]"
            >
              <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center text-2xl shadow-[0_0_18px_rgba(248,113,113,0.9)]">
                +
              </div>
              <h2 className="text-lg font-semibold">Start with a new resume</h2>
              <p className="text-sm text-gray-300">
                Build from scratch with structured sections and AI help for bullets and summary.
              </p>
              <button
                onClick={() => setMode("new")}
                className="mt-2 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-sm font-medium shadow-[0_0_16px_rgba(248,113,113,0.7)] transition"
              >
                Create new
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, ease: "easeOut", delay: 0.05 }}
              className="bg-black/70 border border-red-500/30 rounded-2xl p-6 flex flex-col items-start gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center">
                <span className="text-xl">⭱</span>
              </div>
              <h2 className="text-lg font-semibold">Upload an existing resume</h2>
              <p className="text-sm text-gray-300">
                Import PDF, DOCX, or TXT and quickly refine it in your chosen template.
              </p>
              <label className="mt-2 inline-flex items-center gap-3 px-4 py-2 rounded-lg border border-red-500/40 bg-black/80 cursor-pointer text-sm hover:bg-red-600/10 transition">
                <input
                  type="file"
                  accept=".pdf,.docx,.txt"
                  className="hidden"
                  onChange={(e) => handleResumeUpload(e.target.files?.[0])}
                />
                <span>{uploading ? "Reading file..." : "Choose file"}</span>
              </label>
              <p className="text-[11px] text-gray-400 mt-1">
                Supported formats: PDF, DOCX, TXT
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  // STEP 3 → main builder
  return (
    <div className="min-h-screen text-white p-4 bg-gradient-to-br from-black via-[#1b0205] to-black">
      <div className="h-1 w-full bg-gradient-to-r from-red-500 via-transparent to-red-500 mb-4 rounded-full" />

      <div className="flex justify-between items-center mb-4">
        <h1
          className="text-3xl font-bold"
        >
          Resume Builder
        </h1>

        <button
          onClick={() => setTemplate(null)}
          className="px-4 py-2 bg-black/70 border border-red-500/60 rounded-lg hover:bg-red-600/10 transition"
        >
          ← Change Template
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="bg-black/70 p-4 rounded-xl border border-red-500/40 overflow-y-scroll max-h-[88vh] shadow-[0_0_30px_rgba(248,113,113,0.35)]"
        >
          <ResumeForm
            formData={formData}
            setFormData={setFormData}
            template={template}
            resumeRef={resumeRef}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: "easeOut", delay: 0.05 }}
          className="bg-black/80 text-white p-4 rounded-xl border border-red-500/30 overflow-y-scroll max-h-[88vh]"
        >
          <ResumePreview
            formData={formData}
            template={template}
            resumeRef={resumeRef}
          />
        </motion.div>
      </div>
    </div>
  );
}
