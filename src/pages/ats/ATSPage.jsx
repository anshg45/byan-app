import React, { useState } from "react";

export default function ATSPage() {
  const [resume, setResume] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  // NO NGROK — LOCAL BACKEND
  const API_URL = "http://localhost:5000";

  // TEXT ATS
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

  // FILE ATS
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

  return (
    <div className="p-6 text-white">
      <h1 className="text-3xl font-bold mb-4">ATS Resume Analyzer</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <p className="font-semibold mb-1">Paste Your Resume:</p>
          <textarea
            className="w-full h-64 p-3 bg-gray-900 border border-gray-700 rounded"
            value={resume}
            onChange={(e) => setResume(e.target.value)}
          />
        </div>

        <div>
          <p className="font-semibold mb-1">Paste Job Description:</p>
          <textarea
            className="w-full h-64 p-3 bg-gray-900 border border-gray-700 rounded"
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
          />
        </div>
      </div>

      <button
        onClick={analyzeATS}
        disabled={loading}
        className="mt-5 mr-4 px-6 py-2 bg-blue-600 rounded hover:bg-blue-700"
      >
        {loading ? "Analyzing..." : "Run ATS (Text)"}
      </button>

      <div className="mt-8">
        <p className="font-semibold mb-2">Upload PDF or DOCX:</p>

        <input
          type="file"
          accept=".pdf,.docx"
          onChange={(e) => setFile(e.target.files[0])}
          className="text-white mb-3"
        />

        <button
          onClick={analyzeFileATS}
          disabled={loading}
          className="px-6 py-2 bg-purple-600 rounded hover:bg-purple-700"
        >
          {loading ? "Analyzing File..." : "Run ATS (Upload File)"}
        </button>
      </div>

      {result && (
        <div className="mt-8 p-6 bg-gray-900 border border-gray-700 rounded">
          <h2 className="text-2xl font-bold mb-4">ATS Results</h2>

          <p><strong>Score:</strong> {result.score} / 100</p>

          <div className="mt-3">
            <strong>Matched Keywords:</strong>
            <ul className="list-disc ml-6 text-green-400">
              {result.matched.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="mt-3">
            <strong>Missing Keywords:</strong>
            <ul className="list-disc ml-6 text-red-400">
              {result.missing.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="mt-3">
            <strong>Suggestions:</strong>
            <p className="text-blue-300">
              {Array.isArray(result.suggestions)
                ? result.suggestions.join(", ")
                : result.suggestions}
            </p>
          </div>

          {result.extractedText && (
            <div className="mt-5">
              <strong>Extracted Text:</strong>
              <pre className="whitespace-pre-wrap bg-black/30 p-3 rounded mt-2">
                {result.extractedText}
              </pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
