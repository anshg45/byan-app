import React, { useState } from "react";

export default function ResumeForm({ formData, setFormData, template }) {

  const [jobDescription, setJobDescription] = useState("");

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
    try {
        const res = await fetch("http://localhost:5000/ai/rewrite", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            prompt: `Rewrite professionally and ATS optimized: ${text}`
          })
        });
    
        const data = await res.json();
        if (data.text) {
            updateSection(section, index, "desc", data.text.trim());
        }
    } catch (error) {
        console.error("AI Rewrite failed", error);
        alert("AI Rewrite failed. Check backend.");
    }
  };

  // ---------------- AI : TAILOR TO JD ----------------
  const tailorToJD = async () => {
    try {
        const res = await fetch("http://localhost:5000/ai/tailor", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            jd: jobDescription,
            resume: JSON.stringify(formData)
          })
        });
    
        const data = await res.json();
        
        if (data.text) {
            alert("Resume optimized. Check summary.");
            setFormData({ ...formData, summary: data.text });
        }
    } catch (error) {
        console.error("AI Tailor failed", error);
        alert("AI Tailor failed. Check backend.");
    }
  };

  return (
    <div className="space-y-8 text-white">

        {/* PERSONAL INFO */}
        <section className="bg-gray-800 p-4 rounded-xl border border-gray-700">
          <h2 className="text-xl font-semibold text-cyan-400">Personal Info</h2>

          {["name","email","phone","location","linkedin","github","portfolio"].map(f=>(
            <div key={f} className="mt-2">
                <label className="text-xs text-gray-400 ml-1">{f.toUpperCase()}</label>
                <input
                  className="w-full p-2 bg-gray-900 rounded border border-gray-800 focus:border-cyan-500 outline-none"
                  placeholder={f.toUpperCase()}
                  value={formData.personal[f] || ""}
                  onChange={(e)=>setFormData({...formData, personal:{...formData.personal,[f]:e.target.value}})}
                />
            </div>
          ))}
        </section>

        {/* SUMMARY */}
        <section className="bg-gray-800 p-4 rounded-xl border border-gray-700">
          <h2 className="text-xl font-semibold text-cyan-400">Professional Summary</h2>

          <textarea
            className="w-full mt-2 p-2 bg-gray-900 rounded border border-gray-800 focus:border-cyan-500 outline-none"
            rows={4}
            value={formData.summary || ""}
            onChange={(e)=>setFormData({...formData, summary:e.target.value})}
          />

        </section>

        {/* JOB DESCRIPTION FOR AI */}
        <section className="bg-gray-800 p-4 rounded-xl border border-gray-700">
          <h2 className="text-xl font-semibold text-purple-400">Paste Job Description</h2>

          <textarea
            className="w-full mt-2 p-2 bg-gray-900 rounded border border-gray-800 focus:border-purple-500 outline-none"
            rows={4}
            value={jobDescription}
            onChange={(e)=>setJobDescription(e.target.value)}
            placeholder="Paste the job description here to tailor your resume..."
          />

          <button onClick={tailorToJD} className="mt-2 w-full bg-purple-600 hover:bg-purple-700 p-2 rounded font-semibold transition-colors">
            🎯 Tailor Resume to JD
          </button>
        </section>

        {/* SECTIONS */}
        {[
          ["education","EDUCATION"],
          ["experience","EXPERIENCE"],
          ["projects","PROJECTS"],
          ["skills","SKILLS"],
          ["leadership", "LEADERSHIP"],
          ["certifications", "CERTIFICATIONS"],
          ["research", "RESEARCH"]
        ].map(([section,label])=>(
          <section
            key={section}
            className="bg-gray-800 p-4 rounded-xl border border-gray-700"
          >
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-xl font-semibold text-cyan-400">{label}</h2>
              <button className="bg-cyan-600 hover:bg-cyan-700 px-3 py-1 rounded text-sm transition-colors" onClick={()=>addEntry(section)}>+ Add</button>
            </div>

            {(formData[section] || []).map((item,index)=>(
              <div key={index} className="bg-gray-900 p-3 mt-3 rounded border border-gray-800">

                <input
                  className="w-full bg-gray-800 p-2 rounded mb-2 border border-gray-700 focus:border-cyan-500 outline-none"
                  placeholder="Title / Role / Degree"
                  value={item.title}
                  onChange={(e)=>updateSection(section,index,"title",e.target.value)}
                />

                <textarea
                  className="w-full bg-gray-800 p-2 rounded border border-gray-700 focus:border-cyan-500 outline-none"
                  placeholder="Description / Details"
                  rows={3}
                  value={item.desc}
                  onChange={(e)=>updateSection(section,index,"desc",e.target.value)}
                />

                <div className="flex gap-2 mt-2 justify-end">
                  <button
                    className="bg-purple-600 hover:bg-purple-700 px-3 py-1 rounded text-xs transition-colors"
                    onClick={()=>rewriteBullet(item.desc,section,index)}
                  >
                    ✨ Rewrite
                  </button>

                  <button
                    className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-xs transition-colors"
                    onClick={()=>removeEntry(section,index)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </section>
        ))}
    </div>
  );
}
