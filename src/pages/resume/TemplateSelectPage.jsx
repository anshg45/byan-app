import React from "react";
export default function TemplateSelectPage({ setTemplate }) {

  const templates = [
    { id: "modern", name: "Modern Blue", preview: "/images/templates/modern-preview.png" },
    { id: "minimal", name: "Minimal Clean", preview: "/images/templates/minimal-preview.png" },
    { id: "elegant", name: "Elegant", preview: "/images/templates/elegant-preview.png" },
    { id: "classic", name: "Classic", preview: "/images/templates/classic-preview.png" },
    { id: "professional", name: "Professional", preview: "/images/templates/professional-preview.png" },
    { id: "creative", name: "Creative", preview: "/images/templates/creative-preview.png" },
    { id: "gradient", name: "Gradient", preview: "/images/templates/gradient-preview.png" },
    { id: "timeline", name: "Timeline", preview: "/images/templates/timeline-preview.png" }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6">

      {templates.map(t => (
        <div
          key={t.id}
          className="bg-[#0d1524] rounded-xl p-4 cursor-pointer hover:scale-105 transition"
          onClick={() => setTemplate(t.id)}   // ⬅️ yahi sabse important
        >
          <img src={t.preview} className="h-48 w-full object-cover rounded" />
          <p className="text-center mt-2">{t.name}</p>
        </div>
      ))}

    </div>
  );
}
