import React from "react";

export default function ElegantTemplate({ data }) {
  return (
    <div className="h-full w-full bg-white text-gray-800 p-12 box-border leading-relaxed tracking-wide" style={{ minHeight: "297mm", fontFamily: 'Georgia, Cambria, "Times New Roman", Times, serif' }}>
      
      {/* HEADER */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-normal text-gray-900 mb-4 uppercase tracking-widest" style={{ letterSpacing: '0.1em' }}>
            {data.personal.name || "Your Name"}
        </h1>
        <div className="flex justify-center flex-wrap gap-6 text-sm italic text-gray-600 border-t border-b border-gray-200 py-4 mx-10">
            {data.personal.email && <span className="whitespace-nowrap">{data.personal.email}</span>}
            {data.personal.phone && <span className="whitespace-nowrap">{data.personal.phone}</span>}
            {data.personal.location && <span className="whitespace-nowrap">{data.personal.location}</span>}
        </div>
      </div>

      {/* SUMMARY */}
      {(data.summary || !data.hasData) && (
        <div className="mb-10">
            <h2 className="text-sm font-bold text-gray-900 border-b border-gray-300 pb-2 mb-4 uppercase tracking-[0.2em] text-center">Profile</h2>
            <p className="text-gray-700 text-left leading-8 tracking-wide">
                {data.summary || <span className="text-gray-400 italic">Add your professional profile...</span>}
            </p>
        </div>
      )}

      {/* EXPERIENCE */}
      {(data.experience?.length > 0 || !data.hasData) && (
        <div className="mb-10">
            <h2 className="text-sm font-bold text-gray-900 border-b border-gray-300 pb-2 mb-6 uppercase tracking-[0.2em] text-center">Professional Experience</h2>
            <div className="space-y-8">
                {data.experience?.length > 0 ? data.experience.map((exp, i) => (
                    <div key={i}>
                        <div className="flex justify-between items-baseline mb-2 flex-wrap">
                            <h3 className="font-bold text-lg text-gray-900 tracking-wide mr-2">{exp.title}</h3>
                            <span className="text-sm italic text-gray-500 whitespace-nowrap">202X - Present</span>
                        </div>
                        <p className="text-gray-700 whitespace-pre-wrap text-left leading-7 tracking-wide">{exp.desc}</p>
                    </div>
                )) : (
                    <div className="text-center text-gray-400 italic text-sm">Add experience details...</div>
                )}
            </div>
        </div>
      )}

      {/* EDUCATION */}
      {(data.education?.length > 0 || !data.hasData) && (
        <div className="mb-10">
            <h2 className="text-sm font-bold text-gray-900 border-b border-gray-300 pb-2 mb-6 uppercase tracking-[0.2em] text-center">Education</h2>
            <div className="space-y-6">
                {data.education?.length > 0 ? data.education.map((edu, i) => (
                    <div key={i} className="flex justify-between flex-wrap">
                        <div className="mr-4 mb-2 sm:mb-0">
                            <h3 className="font-bold text-lg text-gray-900 tracking-wide">{edu.title}</h3>
                            <p className="text-gray-600 italic text-left leading-relaxed">{edu.desc}</p>
                        </div>
                        <span className="text-sm italic text-gray-500 whitespace-nowrap">Graduated 202X</span>
                    </div>
                )) : (
                    <div className="text-center text-gray-400 italic text-sm">Add education details...</div>
                )}
            </div>
        </div>
      )}

      {/* SKILLS & OTHERS */}
      <div className="grid grid-cols-2 gap-10">
          {(data.skills?.length > 0 || !data.hasData) && (
            <div>
                <h2 className="text-sm font-bold text-gray-900 border-b border-gray-300 pb-2 mb-4 uppercase tracking-[0.2em] text-center">Expertise</h2>
                {data.skills?.length > 0 ? (
                    <ul className="list-disc ml-5 space-y-2 text-gray-700 leading-relaxed tracking-wide">
                        {data.skills.map((skill, i) => (
                            <li key={i}>{skill.title}</li>
                        ))}
                    </ul>
                ) : (
                    <div className="text-center text-gray-400 italic text-sm">Add skills...</div>
                )}
            </div>
          )}
          
          {(data.projects?.length > 0 || !data.hasData) && (
            <div>
                <h2 className="text-sm font-bold text-gray-900 border-b border-gray-300 pb-2 mb-4 uppercase tracking-[0.2em] text-center">Key Projects</h2>
                {data.projects?.length > 0 ? (
                    <ul className="list-disc ml-5 space-y-2 text-gray-700 leading-relaxed tracking-wide">
                        {data.projects.map((proj, i) => (
                            <li key={i}>
                                <span className="font-bold">{proj.title}</span>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <div className="text-center text-gray-400 italic text-sm">Add projects...</div>
                )}
            </div>
          )}
      </div>

    </div>
  );
}
