import React from "react";
import ModernTemplate from "./templates/modern";
import MinimalTemplate from "./templates/minimal";
import ElegantTemplate from "./templates/elegant";
import ProfessionalTemplate from "./templates/professional";
import CreativeTemplate from "./templates/creative";
import CompactTemplate from "./templates/compact";
import CorporateTemplate from "./templates/corporate";
import AcademicTemplate from "./templates/academic";
import SeniorTemplate from "./templates/senior";

export default function ResumePreview({ template, formData, resumeRef }) {

  const cleanData = {
    personal: formData.personal || {},
    summary: formData.summary || "",
    education: formData.education || [],
    experience: formData.experience || [],
    leadership: formData.leadership || [],
    projects: formData.projects || [],
    research: formData.research || [],
    certifications: formData.certifications || [],
    skills: formData.skills || [],
  };

  const hasData =
    !!cleanData.summary ||
    cleanData.education.length > 0 ||
    cleanData.experience.length > 0 ||
    cleanData.projects.length > 0 ||
    cleanData.skills.length > 0;

  const dataWithFlags = { ...cleanData, hasData };

  const renderTemplate = () => {
    switch (template) {
      case "modern":
        return <ModernTemplate data={dataWithFlags} />;
      case "minimal":
        return <MinimalTemplate data={dataWithFlags} />;
      case "elegant":
        return <ElegantTemplate data={dataWithFlags} />;
      case "classic":
        return <AcademicTemplate data={dataWithFlags} />;
      case "professional":
        return <ProfessionalTemplate data={dataWithFlags} />;
      case "creative":
        return <CreativeTemplate data={dataWithFlags} />;
      case "compact":
        return <CompactTemplate data={dataWithFlags} />;
      case "corporate":
        return <CorporateTemplate data={dataWithFlags} />;
      case "academic":
        return <AcademicTemplate data={dataWithFlags} />;
      case "senior":
        return <SeniorTemplate data={dataWithFlags} />;
      default:
        return <ModernTemplate data={dataWithFlags} />;
    }
  };

  return (
    <div
      ref={resumeRef}
      className="bg-white text-black min-h-[90vh] overflow-y-auto"
    >
      {renderTemplate()}
    </div>
  );
}
