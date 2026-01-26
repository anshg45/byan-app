import React from "react";

export default function MinimalTemplate({ data }) {
  return (
    <div className="h-full w-full bg-white text-gray-900 font-sans p-10 box-border leading-relaxed tracking-normal" style={{ minHeight: "297mm" }}>
      
      {/* HEADER */}
      <header className="text-center mb-12 border-b border-gray-200 pb-8">
        <h1 className="text-5xl font-light tracking-wider text-gray-900 uppercase mb-4">
            {data.personal.name || "YOUR NAME"}
        </h1>
        <div className="flex justify-center flex-wrap gap-6 text-sm text-gray-500 uppercase tracking-widest font-medium">
            {data.personal.email && <span>{data.personal.email}</span>}
            {data.personal.phone && <span>{data.personal.phone}</span>}
            {data.personal.location && <span>{data.personal.location}</span>}
            {data.personal.linkedin && <span>LinkedIn</span>}
            {data.personal.portfolio && <span>Portfolio</span>}
        </div>
      </header>

      {/* SUMMARY */}
      {(data.summary || !data.hasData) && (
        <section className="mb-10">
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-4 border-b border-gray-100 pb-2">Profile</h2>
            <p className="text-gray-700 text-sm leading-relaxed text-left break-words">
                {data.summary || <span className="text-gray-300 italic">Your professional profile will appear here...</span>}
            </p>
        </section>
      )}

      {/* EXPERIENCE */}
      {(data.experience?.length > 0 || !data.hasData) && (
        <section className="mb-10">
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-6 border-b border-gray-100 pb-2">Experience</h2>
            <div className="space-y-8">
                {data.experience?.length > 0 ? data.experience.map((exp, i) => (
                    <div key={i} className="flex flex-row gap-6">
                        <div className="w-32 flex-shrink-0 text-sm font-semibold text-gray-500 pt-1">202X - Present</div>
                        <div className="flex-grow">
                            <h3 className="font-bold text-lg text-gray-900 mb-1">{exp.title}</h3>
                            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-wrap text-left break-words">{exp.desc}</p>
                        </div>
                    </div>
                )) : (
                    <div className="text-gray-300 italic text-sm">Add experience to see it here...</div>
                )}
            </div>
        </section>
      )}

      {/* EDUCATION */}
      {(data.education?.length > 0 || !data.hasData) && (
        <section className="mb-10">
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-6 border-b border-gray-100 pb-2">Education</h2>
            <div className="space-y-6">
                {data.education?.length > 0 ? data.education.map((edu, i) => (
                    <div key={i} className="flex flex-row gap-6">
                        <div className="w-32 flex-shrink-0 text-sm font-semibold text-gray-500 pt-1">Year</div>
                        <div className="flex-grow">
                            <h3 className="font-bold text-lg text-gray-900 mb-1">{edu.title}</h3>
                            <p className="text-sm text-gray-600 leading-relaxed text-left break-words">{edu.desc}</p>
                        </div>
                    </div>
                )) : (
                    <div className="text-gray-300 italic text-sm">Add education to see it here...</div>
                )}
            </div>
        </section>
      )}

      {/* SKILLS */}
      {(data.skills?.length > 0 || !data.hasData) && (
        <section>
            <h2 className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mb-4 border-b border-gray-100 pb-2">Skills</h2>
            <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-gray-700">
                {data.skills?.length > 0 ? data.skills.map((skill, i) => (
                    <div key={i} className="flex items-center">
                        <span className="font-bold text-gray-900 mr-2">{skill.title}</span>
                        {skill.desc && <span className="text-gray-500">- {skill.desc}</span>}
                    </div>
                )) : (
                    <div className="text-gray-300 italic text-sm">Add skills to see them here...</div>
                )}
            </div>
        </section>
      )}

    </div>
  );
}
