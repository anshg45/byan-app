import React, { useState } from "react";

export default function ATSPage() {
  const [resume, setResume] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const API_URL = "http://localhost:5000";

  function getScoreTone(score) {
    if (score >= 80) return { label: "Strong match", color: "text-emerald-400", pill: "bg-emerald-500/10 border-emerald-500/40" };
    if (score >= 60) return { label: "Good match", color: "text-amber-300", pill: "bg-amber-500/10 border-amber-500/40" };
    if (score >= 40) return { label: "Needs improvement", color: "text-orange-300", pill: "bg-orange-500/10 border-orange-500/40" };
    return { label: "Low match", color: "text-rose-300", pill: "bg-rose-500/10 border-rose-500/40" };
  }

  async function analyzeATS() {
    if (!resume || !jobDescription) {
      alert("Please paste your resume and job description.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/analyze-ats`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ resume, jobDescription }),
      });

      const data = await response.json();

      setResult({
        score: data?.score || 0,
        matched: data?.matched || [],
        missing: data?.missing || [],
        suggestions: data?.suggestions || "No suggestions available.",
        extractedText: data?.extractedText || null,
      });

    } catch (err) {
      console.error(err);
      alert("Server error.");
      setResult({
        score: 0,
        matched: [],
        missing: [],
        suggestions: "Server error — could not analyze resume.",
      });
    }

    setLoading(false);
  }

  async function analyzeFileATS() {
    if (!file || !jobDescription) {
      alert("Upload a file & enter JD.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("jobDescription", jobDescription);

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/upload-resume-ats`, {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      setResult({
        score: data?.score || 0,
        matched: data?.matched || [],
        missing: data?.missing || [],
        suggestions: data?.suggestions || "No suggestions available.",
        extractedText: data?.extractedText || null,
      });

    } catch (err) {
      console.error(err);
      alert("File ATS failed.");
      setResult({
        score: 0,
        matched: [],
        missing: [],
        suggestions: "Could not extract text from file.",
      });
    }

    setLoading(false);
  }

  const scoreTone = getScoreTone(result?.score || 0);

  return (
    <div className="min-h-screen bg-black text-white px-4 py-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs tracking-[0.2em] uppercase text-red-400">ATS check</p>
            <h1 className="text-3xl md:text-4xl font-bold">ATS Resume Analyzer</h1>
            <p className="text-sm md:text-base text-gray-400 max-w-2xl">
              Paste your resume and job description to see an ATS-style match score, key skills alignment, and targeted improvement tips.
            </p>
          </div>

          <div className="flex flex-col items-end gap-2">
            {result && (
              <div className={`rounded-2xl border px-4 py-3 flex flex-col items-end ${scoreTone.pill}`}>
                <span className="text-xs text-gray-300">Match score</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-semibold">{result.score}</span>
                  <span className="text-sm text-gray-300">/ 100</span>
                </div>
                <span className={`text-xs font-medium ${scoreTone.color}`}>{scoreTone.label}</span>
              </div>
            )}
            <p className="text-[11px] text-gray-500">
              Your data is processed only for this analysis and not stored.
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-4 md:p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-medium text-gray-100">Paste your resume</div>
                  <div className="text-xs text-gray-500">Full resume text works best for accurate keyword matching.</div>
                </div>
                <span className="text-[11px] text-gray-500">
                  {resume.length ? `${resume.length} chars` : "Plain text recommended"}
                </span>
              </div>
              <textarea
                className="mt-2 w-full h-64 p-3 bg-gray-950 border border-gray-800 rounded-xl text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500/60 focus:border-red-500/60"
                placeholder="Paste your resume content here..."
                value={resume}
                onChange={(e) => setResume(e.target.value)}
              />
            </div>

            <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-4 md:p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-sm font-medium text-gray-100">Paste job description</div>
                  <div className="text-xs text-gray-500">Use the exact JD from the company careers page or posting.</div>
                </div>
                <span className="text-[11px] text-gray-500">
                  {jobDescription.length ? `${jobDescription.length} chars` : "Target role details"}
                </span>
              </div>
              <textarea
                className="mt-2 w-full h-64 p-3 bg-gray-950 border border-gray-800 rounded-xl text-sm text-gray-100 focus:outline-none focus:ring-2 focus:ring-red-500/60 focus:border-red-500/60"
                placeholder="Paste the job description here..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
              />
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={analyzeATS}
                  disabled={loading}
                  className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 disabled:bg-red-900 text-sm font-medium disabled:cursor-not-allowed transition-colors"
                >
                  {loading ? "Analyzing text..." : "Run ATS on text"}
                </button>

                <label className="inline-flex items-center gap-3 px-3 py-2 border border-gray-700 rounded-xl bg-gray-900 text-xs text-gray-300 cursor-pointer">
                  <input
                    type="file"
                    accept=".pdf,.docx"
                    onChange={(e) => setFile(e.target.files[0])}
                    className="hidden"
                  />
                  <span>{file ? file.name : "Attach PDF or DOCX"}</span>
                </label>

                <button
                  onClick={analyzeFileATS}
                  disabled={loading}
                  className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:bg-purple-900 text-sm font-medium disabled:cursor-not-allowed transition-colors"
                >
                  {loading ? "Analyzing file..." : "Run ATS on file"}
                </button>
              </div>

              <p className="text-[11px] text-gray-500">
                Tip: start with text analysis, then validate with your final PDF or DOCX.
              </p>
            </div>
          </div>

          <div className="bg-gray-900/80 border border-gray-800 rounded-2xl p-4 md:p-5 flex flex-col gap-4">
            {!result && (
              <div className="flex-1 flex flex-col justify-center text-sm text-gray-400 gap-3">
                <p className="font-medium text-gray-200">How this ATS check helps you</p>
                <ul className="list-disc ml-4 space-y-1">
                  <li>Estimates how well your resume aligns with the job.</li>
                  <li>Highlights important skills you already mention.</li>
                  <li>Shows missing keywords recruiters expect to see.</li>
                  <li>Generates concise suggestions to improve your match.</li>
                </ul>
              </div>
            )}

            {result && (
              <>
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-200">Keyword alignment</p>
                  <div className="text-xs text-gray-400">
                    Matched {result.matched.length} and missing {result.missing.length} tracked skills.
                  </div>
                </div>

                {!!result.matched.length && (
                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-wide text-emerald-400">Present in resume</p>
                    <div className="flex flex-wrap gap-1.5">
                      {result.matched.map((item, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 rounded-full border border-emerald-500/40 bg-emerald-500/10 text-[11px] text-emerald-200"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {!!result.missing.length && (
                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-wide text-rose-400">Missing or weak</p>
                    <div className="flex flex-wrap gap-1.5">
                      {result.missing.map((item, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 rounded-full border border-rose-500/40 bg-rose-500/10 text-[11px] text-rose-200"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {result.suggestions && (
                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-wide text-red-400">Targeted suggestions</p>
                    <p className="text-sm text-gray-200 whitespace-pre-line leading-relaxed">
                      {Array.isArray(result.suggestions)
                        ? result.suggestions.join("\n")
                        : result.suggestions}
                    </p>
                  </div>
                )}

                {result.extractedText && (
                  <details className="mt-1">
                    <summary className="text-xs text-gray-400 cursor-pointer">
                      Show extracted text from uploaded file
                    </summary>
                    <pre className="mt-2 whitespace-pre-wrap bg-black/40 p-3 rounded-md text-xs text-gray-300 max-h-64 overflow-y-auto">
                      {result.extractedText}
                    </pre>
                  </details>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
