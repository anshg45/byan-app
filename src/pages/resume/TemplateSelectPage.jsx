import React from "react";

export default function TemplateSelectPage({ setTemplate }) {

  const templates = [
    { id: "modern", name: "Modern Blue", preview: "/images/templates/modern-preview.png" },
    { id: "minimal", name: "Minimal Clean", preview: "/images/templates/minimal-preview.png" },
    { id: "elegant", name: "Elegant", preview: "/images/templates/elegant-preview.png" },
    { id: "professional", name: "Professional", preview: "/images/templates/professional-preview.png" },
    { id: "creative", name: "Creative", preview: "/images/templates/creative-preview.png" },
    { id: "classic", name: "Classic Professional", preview: "/images/templates/classic-professional-preview.png" },
    { id: "compact", name: "Compact ATS", preview: "/images/templates/compact-ats-preview.png" },
    { id: "modern_prof", name: "Modern Professional", preview: "/images/templates/modern-professional-preview.png" }
  ];

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-3xl font-bold text-center mb-8">Choose Your Resume Template</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {templates.map(t => (
          <div
            key={t.id}
            className="group bg-gray-900 rounded-xl overflow-hidden border border-gray-800 cursor-pointer hover:border-cyan-500 transition-all hover:shadow-lg hover:shadow-cyan-500/20"
            onClick={() => setTemplate(t.id)}
          >
            <div className="h-64 overflow-hidden bg-gray-800">
                <img 
                    src={t.preview} 
                    alt={t.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" 
                    onError={(e) => {e.target.src = "https://placehold.co/400x600?text=Preview"}}
                />
            </div>
            <div className="p-4">
                <h3 className="text-lg font-semibold text-center group-hover:text-cyan-400 transition-colors">{t.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
