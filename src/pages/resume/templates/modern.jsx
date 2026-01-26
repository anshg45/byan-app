import React from "react";

export default function ModernTemplate({ data }) {
  return (
    <div className="h-full w-full bg-white text-gray-800 font-sans p-8 box-border" style={{ minHeight: "297mm" }}>
      
      {/* HEADER */}
      <div className="border-b-4 border-blue-600 pb-4 mb-6">
        <h1 className="text-4xl font-extrabold text-blue-800 uppercase tracking-wide">
            {data.personal.name || "YOUR NAME"}
        </h1>
        <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-600 font-medium">
            {data.personal.email && <span>📧 {data.personal.email}</span>}
            {data.personal.phone && <span>📱 {data.personal.phone}</span>}
            {data.personal.location && <span>📍 {data.personal.location}</span>}
            {data.personal.linkedin && <span>🔗 {data.personal.linkedin}</span>}
            {data.personal.portfolio && <span>🌐 {data.personal.portfolio}</span>}
        </div>
      </div>

      {/* SUMMARY */}
      {(data.summary || !data.hasData) && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-blue-700 mb-2 uppercase tracking-wider border-b border-gray-300 pb-1">Professional Profile</h2>
            <p className="text-sm leading-relaxed text-gray-700 text-left break-words">
                {data.summary || <span className="text-gray-400 italic">Add your professional summary...</span>}
            </p>
          </div>
      )}

      {/* EXPERIENCE */}
      {(data.experience?.length > 0 || !data.hasData) && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-blue-700 mb-3 uppercase tracking-wider border-b border-gray-300 pb-1">Experience</h2>
          <div className="space-y-4">
            {data.experience?.length > 0 ? data.experience.map((exp, i) => (
              <div key={i}>
                <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-lg text-gray-900">{exp.title}</h3>
                </div>
                <p className="text-sm text-gray-700 whitespace-pre-line mt-1 text-left break-words">{exp.desc}</p>
              </div>
            )) : (
              <div className="text-gray-400 italic text-sm">Add experience to populate this section...</div>
            )}
          </div>
        </div>
      )}

      {/* PROJECTS */}
      {(data.projects?.length > 0 || !data.hasData) && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-blue-700 mb-3 uppercase tracking-wider border-b border-gray-300 pb-1">Projects</h2>
          <div className="space-y-4">
            {data.projects?.length > 0 ? data.projects.map((proj, i) => (
              <div key={i}>
                <h3 className="font-bold text-md text-gray-900">{proj.title}</h3>
                <p className="text-sm text-gray-700 mt-1 text-left break-words">{proj.desc}</p>
              </div>
            )) : (
              <div className="text-gray-400 italic text-sm">Add projects here...</div>
            )}
          </div>
        </div>
      )}

      {/* EDUCATION */}
      {(data.education?.length > 0 || !data.hasData) && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-blue-700 mb-3 uppercase tracking-wider border-b border-gray-300 pb-1">Education</h2>
          <div className="space-y-3">
            {data.education?.length > 0 ? data.education.map((edu, i) => (
              <div key={i}>
                <h3 className="font-bold text-md text-gray-900">{edu.title}</h3>
                <p className="text-sm text-gray-600">{edu.desc}</p>
              </div>
            )) : (
              <div className="text-gray-400 italic text-sm">Add education details...</div>
            )}
          </div>
        </div>
      )}

      {/* SKILLS */}
      {(data.skills?.length > 0 || !data.hasData) && (
        <div className="mb-6">
          <h2 className="text-xl font-bold text-blue-700 mb-3 uppercase tracking-wider border-b border-gray-300 pb-1">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {data.skills?.length > 0 ? data.skills.map((skill, i) => (
              <span key={i} className="bg-gray-100 text-gray-800 px-3 py-1 rounded text-sm font-medium border border-gray-200">
                {skill.title}
              </span>
            )) : (
              <div className="text-gray-400 italic text-sm">Add skills...</div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
