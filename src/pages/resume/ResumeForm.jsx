import React, { useState } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { generateDOCX } from "./generators/docxGenerator";
import { motion, AnimatePresence } from "framer-motion";

export default function ResumeForm({ template, formData, setFormData, resumeRef }) {
  const [jobDescription, setJobDescription] = useState("");
  const [step, setStep] = useState(0);

  // ----------- HELPERS -----------
  const updateSection = (section, index, key, value) => {
    const updated = [...formData[section]];
    updated[index][key] = value;
    setFormData({ ...formData, [section]: updated });
  };

  const addEntry = (section) => {
    setFormData({
      ...formData,
      [section]: [...formData[section], { title: "", desc: "" }],
    });
  };

  const removeEntry = (section, index) => {
    const updated = [...formData[section]];
    updated.splice(index, 1);
    setFormData({ ...formData, [section]: updated });
  };

  // ---------------- AI : REWRITE BULLET ----------------
  const rewriteBullet = async (text, section, index) => {
    const res = await fetch("http://localhost:5000/ai/rewrite", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt: `Rewrite professionally and ATS optimized: ${text}`
      })
    });

    const data = await res.json();

    updateSection(section, index, "desc", data.text.trim());
  };

  // ---------------- AI : TAILOR TO JD ----------------
  const tailorToJD = async () => {
    const res = await fetch("http://localhost:5000/ai/rewrite", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt: `
Tailor this resume content to match job description.

Job Description:
${jobDescription}

Resume:
${JSON.stringify(formData)}
`
      })
    });

    const data = await res.json();

    alert("Resume optimized. Check summary & bullets");
    setFormData({ ...formData, summary: data.text });
  };

  // ---------------- EXPORT PDF ----------------
  const downloadPDF = async () => {
    if (!resumeRef?.current) return;
    const element = resumeRef.current;
    const canvas = await html2canvas(element);
    const imgData = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    const imgWidth = pdfWidth - 10;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, "PNG", 5, 5, imgWidth, imgHeight > pdfHeight - 10 ? pdfHeight - 10 : imgHeight);
    pdf.save(`${template || "resume"}.pdf`);
  };

  // ---------------- EXPORT DOCX ----------------
  const downloadDOCX = async () => {
    await generateDOCX(formData, template || "resume");
  };

  const steps = [
    { id: "personal", label: "Personal" },
    { id: "summary", label: "Summary" },
    { id: "jd", label: "Job Description" },
    { id: "education", label: "Education" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" }
  ];

  const activeStep = steps[step].id;

  const goPrev = () => {
    setStep((s) => (s > 0 ? s - 1 : s));
  };

  const goNext = () => {
    setStep((s) => (s < steps.length - 1 ? s + 1 : s));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3 text-xs text-gray-400">
        {steps.map((s, index) => {
          const isActive = index === step;
          const isDone = index < step;
          return (
            <div key={s.id} className="flex items-center gap-2">
              <div
                className={
                  "flex h-6 w-6 items-center justify-center rounded-full border text-[11px]" +
                  (isActive
                    ? " border-red-500 bg-red-600 text-white"
                    : isDone
                    ? " border-red-500 text-red-400"
                    : " border-gray-600")
                }
              >
                {index + 1}
              </div>
              <span className={isActive ? "text-red-400 font-semibold" : ""}>
                {s.label}
              </span>
              {index < steps.length - 1 && (
                <div className="h-px w-6 bg-gray-700" />
              )}
            </div>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="space-y-6"
        >
          {activeStep === "personal" && (
            <section className="bg-gray-800 p-4 rounded-xl border border-gray-700">
              <h2 className="text-xl font-semibold text-red-400">
                Personal Info
              </h2>
              {["name", "email", "phone", "location", "linkedin", "github", "portfolio"].map(
                (f) => (
                  <input
                    key={f}
                    className="w-full mt-2 p-2 bg-gray-900 rounded"
                    placeholder={f.toUpperCase()}
                    value={formData.personal[f]}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        personal: {
                          ...formData.personal,
                          [f]: e.target.value
                        }
                      })
                    }
                  />
                )
              )}
            </section>
          )}

          {activeStep === "summary" && (
            <section className="bg-gray-800 p-4 rounded-xl border border-gray-700">
              <h2 className="text-xl font-semibold text-red-400">
                Professional Summary
              </h2>
              <textarea
                className="w-full mt-2 p-2 bg-gray-900 rounded"
                rows={4}
                value={formData.summary}
                onChange={(e) =>
                  setFormData({ ...formData, summary: e.target.value })
                }
              />
            </section>
          )}

          {activeStep === "jd" && (
            <section className="bg-gray-800 p-4 rounded-xl border border-gray-700">
              <h2 className="text-xl font-semibold text-purple-400">
                Paste Job Description
              </h2>
              <textarea
                className="w-full mt-2 p-2 bg-gray-900 rounded"
                rows={5}
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
              />
              <button
                onClick={tailorToJD}
                className="mt-3 w-full bg-purple-600 p-2 rounded"
              >
                🎯 Tailor Resume to JD
              </button>
            </section>
          )}

          {activeStep === "education" && (
            <section className="bg-gray-800 p-4 rounded-xl border border-gray-700">
              <div className="flex justify-between">
                <h2 className="text-xl font-semibold text-red-400">
                  EDUCATION
                </h2>
                <button
                  className="bg-red-600 px-2 py-1 rounded"
                  onClick={() => addEntry("education")}
                >
                  + Add
                </button>
              </div>
              {formData.education.map((item, index) => (
                <div key={index} className="bg-gray-900 p-3 mt-2 rounded">
                  <input
                    className="w-full bg-gray-800 p-2 rounded"
                    placeholder="Title"
                    value={item.title}
                    onChange={(e) =>
                      updateSection("education", index, "title", e.target.value)
                    }
                  />
                  <textarea
                    className="w-full mt-1 bg-gray-800 p-2 rounded"
                    placeholder="Description"
                    value={item.desc}
                    onChange={(e) =>
                      updateSection("education", index, "desc", e.target.value)
                    }
                  />
                  <div className="flex gap-2 mt-1">
                    <button
                      className="bg-purple-600 px-2 py-1 rounded"
                      onClick={() =>
                        rewriteBullet(item.desc, "education", index)
                      }
                    >
                      ✨ Rewrite with AI
                    </button>
                    <button
                      className="bg-red-600 px-2 py-1 rounded"
                      onClick={() => removeEntry("education", index)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </section>
          )}

          {activeStep === "experience" && (
            <section className="bg-gray-800 p-4 rounded-xl border border-gray-700">
              <div className="flex justify-between">
                <h2 className="text-xl font-semibold text-red-400">
                  EXPERIENCE
                </h2>
                <button
                  className="bg-red-600 px-2 py-1 rounded"
                  onClick={() => addEntry("experience")}
                >
                  + Add
                </button>
              </div>
              {formData.experience.map((item, index) => (
                <div key={index} className="bg-gray-900 p-3 mt-2 rounded">
                  <input
                    className="w-full bg-gray-800 p-2 rounded"
                    placeholder="Title"
                    value={item.title}
                    onChange={(e) =>
                      updateSection("experience", index, "title", e.target.value)
                    }
                  />
                  <textarea
                    className="w-full mt-1 bg-gray-800 p-2 rounded"
                    placeholder="Description"
                    value={item.desc}
                    onChange={(e) =>
                      updateSection("experience", index, "desc", e.target.value)
                    }
                  />
                  <div className="flex gap-2 mt-1">
                    <button
                      className="bg-purple-600 px-2 py-1 rounded"
                      onClick={() =>
                        rewriteBullet(item.desc, "experience", index)
                      }
                    >
                      ✨ Rewrite with AI
                    </button>
                    <button
                      className="bg-red-600 px-2 py-1 rounded"
                      onClick={() => removeEntry("experience", index)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </section>
          )}

          {activeStep === "projects" && (
            <section className="bg-gray-800 p-4 rounded-xl border border-gray-700">
              <div className="flex justify-between">
                <h2 className="text-xl font-semibold text-red-400">
                  PROJECTS
                </h2>
                <button
                  className="bg-red-600 px-2 py-1 rounded"
                  onClick={() => addEntry("projects")}
                >
                  + Add
                </button>
              </div>
              {formData.projects.map((item, index) => (
                <div key={index} className="bg-gray-900 p-3 mt-2 rounded">
                  <input
                    className="w-full bg-gray-800 p-2 rounded"
                    placeholder="Title"
                    value={item.title}
                    onChange={(e) =>
                      updateSection("projects", index, "title", e.target.value)
                    }
                  />
                  <textarea
                    className="w-full mt-1 bg-gray-800 p-2 rounded"
                    placeholder="Description"
                    value={item.desc}
                    onChange={(e) =>
                      updateSection("projects", index, "desc", e.target.value)
                    }
                  />
                  <div className="flex gap-2 mt-1">
                    <button
                      className="bg-purple-600 px-2 py-1 rounded"
                      onClick={() =>
                        rewriteBullet(item.desc, "projects", index)
                      }
                    >
                      ✨ Rewrite with AI
                    </button>
                    <button
                      className="bg-red-600 px-2 py-1 rounded"
                      onClick={() => removeEntry("projects", index)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </section>
          )}

          {activeStep === "skills" && (
            <section className="bg-gray-800 p-4 rounded-xl border border-gray-700">
              <div className="flex justify-between">
                <h2 className="text-xl font-semibold text-red-400">SKILLS</h2>
                <button
                  className="bg-red-600 px-2 py-1 rounded"
                  onClick={() => addEntry("skills")}
                >
                  + Add
                </button>
              </div>
              {formData.skills.map((item, index) => (
                <div key={index} className="bg-gray-900 p-3 mt-2 rounded">
                  <input
                    className="w-full bg-gray-800 p-2 rounded"
                    placeholder="Title"
                    value={item.title}
                    onChange={(e) =>
                      updateSection("skills", index, "title", e.target.value)
                    }
                  />
                  <textarea
                    className="w-full mt-1 bg-gray-800 p-2 rounded"
                    placeholder="Description"
                    value={item.desc}
                    onChange={(e) =>
                      updateSection("skills", index, "desc", e.target.value)
                    }
                  />
                  <div className="flex gap-2 mt-1">
                    <button
                      className="bg-purple-600 px-2 py-1 rounded"
                      onClick={() => rewriteBullet(item.desc, "skills", index)}
                    >
                      ✨ Rewrite with AI
                    </button>
                    <button
                      className="bg-red-600 px-2 py-1 rounded"
                      onClick={() => removeEntry("skills", index)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </section>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-between pt-2">
        <button
          onClick={goPrev}
          disabled={step === 0}
          className="px-3 py-2 rounded bg-gray-800 text-sm disabled:opacity-40"
        >
          Back
        </button>
        <button
          onClick={goNext}
          disabled={step === steps.length - 1}
          className="px-3 py-2 rounded bg-red-600 text-sm disabled:opacity-40"
        >
          Next
        </button>
      </div>

      <div className="grid gap-2 md:grid-cols-2 pt-2">
        <button
          onClick={downloadPDF}
          className="w-full bg-red-600 p-3 rounded"
        >
          📄 Download PDF
        </button>
        <button
          onClick={downloadDOCX}
          className="w-full bg-red-700 p-3 rounded"
        >
          📝 Download DOCX
        </button>
      </div>
    </div>
  );
}
