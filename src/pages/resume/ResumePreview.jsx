import React, { forwardRef } from "react";
import ModernTemplate from "./templates/modern";
import MinimalTemplate from "./templates/minimal";
import ElegantTemplate from "./templates/elegant";
import ProfessionalTemplate from "./templates/professional";
import CreativeTemplate from "./templates/creative";
import ClassicTemplate from "./templates/classic";

const ResumePreview = forwardRef(({ template, formData }, ref) => {

  if (template === "modern" || template === "gradient" || template === "modern_prof") {
    return (
        <div ref={ref} className="bg-white shadow-2xl mx-auto overflow-hidden relative" style={{ width: '210mm', minHeight: '297mm' }}>
            <ModernTemplate data={formData} />
        </div>
    );
  }

  if (template === "minimal" || template === "compact") {
    return (
        <div ref={ref} className="bg-white shadow-2xl mx-auto overflow-hidden relative" style={{ width: '210mm', minHeight: '297mm' }}>
            <MinimalTemplate data={formData} />
        </div>
    );
  }

  if (template === "elegant") {
    return (
        <div ref={ref} className="bg-white shadow-2xl mx-auto overflow-hidden relative" style={{ width: '210mm', minHeight: '297mm' }}>
            <ElegantTemplate data={formData} />
        </div>
    );
  }

  if (template === "classic") {
    return (
        <div ref={ref} className="bg-white shadow-2xl mx-auto overflow-hidden relative" style={{ width: '210mm', minHeight: '297mm' }}>
            <ClassicTemplate data={formData} />
        </div>
    );
  }

  if (template === "professional" || template === "timeline") {
    return (
        <div ref={ref} className="bg-white shadow-2xl mx-auto overflow-hidden relative" style={{ width: '210mm', minHeight: '297mm' }}>
            <ProfessionalTemplate data={formData} />
        </div>
    );
  }

  if (template === "creative") {
    return (
        <div ref={ref} className="bg-white shadow-2xl mx-auto overflow-hidden relative" style={{ width: '210mm', minHeight: '297mm' }}>
            <CreativeTemplate data={formData} />
        </div>
    );
  }

  // Fallback to Classic
  return (
      <div ref={ref} className="bg-white shadow-2xl mx-auto overflow-hidden relative" style={{ width: '210mm', minHeight: '297mm' }}>
        <ClassicTemplate data={formData} />
      </div>
  );
});

export default ResumePreview;
