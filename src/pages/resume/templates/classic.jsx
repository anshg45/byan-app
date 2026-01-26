import React from "react";

export default function ClassicTemplate({ data }) {
  const Section = ({ title, items }) => (
    (items?.length > 0 || !data.hasData) ? (
      <div className="mt-4 mb-4">
        <h2 className="text-lg font-bold border-b border-gray-400 pb-1 mb-2 uppercase tracking-wide">{title}</h2>
        {items?.length > 0 ? (
            <ul className="list-disc ml-5 space-y-2">
            {items.map((e, i) => (
                <li key={i} className="pl-1">
                <div className="flex justify-between items-baseline">
                    <span className="font-bold text-md">{e.title}</span>
                </div>
                <p className="text-sm text-gray-800 leading-relaxed text-left break-words">{e.desc}</p>
                </li>
            ))}
            </ul>
        ) : (
            <div className="text-gray-300 italic text-sm">Add {title.toLowerCase()} to see it here...</div>
        )}
      </div>
    ) : null
  );

  return (
    <div className="h-full w-full bg-white text-gray-900 font-serif p-12 box-border" style={{ minHeight: "297mm" }}>
        
        {/* Header */}
        <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-2">{data.personal.name || "YOUR NAME"}</h1>
            <p className="text-gray-600 text-sm mb-4">
                {data.personal.email || "email@example.com"} {data.personal.phone && `| ${data.personal.phone}`} {data.personal.location && `| ${data.personal.location}`}
            </p>
            {/* Links */}
            <div className="text-sm text-blue-800 flex justify-center gap-4">
                {data.personal.linkedin && <span>{data.personal.linkedin}</span>}
                {data.personal.portfolio && <span>{data.personal.portfolio}</span>}
            </div>
        </div>

        {/* Summary */}
        {(data.summary || !data.hasData) && (
            <div className="mb-6">
                 <h2 className="text-lg font-bold border-b border-gray-400 pb-1 mb-2 uppercase tracking-wide">Professional Summary</h2>
                 <p className="text-sm text-left break-words leading-relaxed">
                     {data.summary || <span className="text-gray-300 italic">Your professional summary will appear here...</span>}
                 </p>
            </div>
        )}

        <Section title="Experience" items={data.experience} />
        <Section title="Education" items={data.education} />
        <Section title="Projects" items={data.projects} />
        <Section title="Skills" items={data.skills} />
        <Section title="Leadership" items={data.leadership} />
        <Section title="Certifications" items={data.certifications} />

    </div>
  );
}
