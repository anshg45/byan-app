import React, { useState, useRef } from "react";
import TemplateSelectPage from "./TemplateSelectPage";
import ResumeForm from "./ResumeForm";
import ResumePreview from "./ResumePreview";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { Document, Packer, Paragraph, TextRun } from "docx";
import { saveAs } from "file-saver";

export default function ResumeBuilderPage() {

  // Selected template
  const [template, setTemplate] = useState(null);
  
  // Zoom state
  const [zoom, setZoom] = useState(0.8);

  // Resume data state
  const [formData, setFormData] = useState({
    personal: {
      name: "",
      email: "",
      phone: "",
      location: "",
      linkedin: "",
      github: "",
      portfolio: ""
    },
    summary: "",
    education: [],
    experience: [],
    projects: [],
    certifications: [],
    skills: [],
    leadership: [],
    research: []
  });

  const loadDemoData = () => {
      setFormData({
          personal: {
              name: "ALEXANDER JOHNSON",
              email: "alex.johnson@example.com",
              phone: "+1 555-0123-456",
              location: "San Francisco, CA",
              linkedin: "linkedin.com/in/alexj",
              github: "github.com/alexj",
              portfolio: "alexj.dev"
          },
          summary: "Creative and detail-oriented Software Engineer with 5+ years of experience in building scalable web applications. Skilled in React, Node.js, and cloud architecture. Proven track record of improving system performance and leading cross-functional teams to success.",
          experience: [
              { title: "Senior Software Engineer @ TechCorp", desc: "Led a team of 5 developers to rebuild the core e-commerce platform, improving load times by 40%.\nImplemented CI/CD pipelines reducing deployment time by 60%.\nMentored junior developers and conducted code reviews." },
              { title: "Software Developer @ WebSolutions", desc: "Developed responsive UI components using React and Tailwind CSS.\nCollaborated with UX designers to implement pixel-perfect designs.\nOptimized database queries for high-volume traffic." }
          ],
          education: [
              { title: "B.S. Computer Science", desc: "University of California, Berkeley (2015-2019)" }
          ],
          skills: [
              { title: "JavaScript (ES6+)" }, { title: "React.js" }, { title: "Node.js" }, { title: "Python" }, { title: "AWS" }, { title: "Docker" }
          ],
          projects: [
              { title: "E-Commerce Dashboard", desc: "Built a real-time analytics dashboard using React and D3.js, processing over 1M events daily." },
              { title: "Task Management API", desc: "Designed a RESTful API using Node.js and MongoDB with JWT authentication." }
          ],
          certifications: [
              { title: "AWS Certified Solutions Architect", desc: "2023" }
          ],
          leadership: [],
          research: []
      });
  };

  const previewRef = useRef();

  // ---------------- EXPORT PDF ----------------
  const downloadPDF = async () => {
    const element = previewRef.current;
    if (!element) return;
    
    try {
        const canvas = await html2canvas(element, { scale: 2 });
        const img = canvas.toDataURL("image/png");

        const pdf = new jsPDF("p", "mm", "a4");
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const imgWidth = canvas.width;
        const imgHeight = canvas.height;
        const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
        
        // Adjust for full page or proper fitting
        const imgX = (pdfWidth - imgWidth * ratio) / 2;
        const imgY = 5; 
        
        // For A4, we usually want to fit width
        const finalWidth = pdfWidth - 10; 
        const finalHeight = (imgHeight * finalWidth) / imgWidth;

        pdf.addImage(img, "PNG", 5, 5, finalWidth, finalHeight);
        pdf.save("resume.pdf");
    } catch (error) {
        console.error("PDF generation failed", error);
        alert("Failed to generate PDF");
    }
  };

  // ---------------- EXPORT DOCX ----------------
  const downloadDOCX = async () => {
    try {
        const children = [
             new Paragraph({
               children: [
                 new TextRun({
                     text: formData.personal.name || "",
                     bold: true,
                     size: 32
                 }),
                 new TextRun({
                     text: `\n${formData.personal.email} | ${formData.personal.phone}`,
                     break: 1
                 }),
                 new TextRun({
                     text: `\n\n${formData.summary}`,
                     break: 2
                 })
               ]
             })
        ];

        // Add Experience
        if(formData.experience.length > 0) {
            children.push(new Paragraph({ text: "\nEXPERIENCE", heading: "Heading2" }));
            formData.experience.forEach(exp => {
                children.push(new Paragraph({
                    children: [
                        new TextRun({ text: exp.title, bold: true }),
                        new TextRun({ text: `\n${exp.desc}`, break: 1 })
                    ]
                }));
            });
        }
        
        // Add Education
        if(formData.education.length > 0) {
            children.push(new Paragraph({ text: "\nEDUCATION", heading: "Heading2" }));
            formData.education.forEach(edu => {
                children.push(new Paragraph({
                    children: [
                        new TextRun({ text: edu.title, bold: true }),
                        new TextRun({ text: `\n${edu.desc}`, break: 1 })
                    ]
                }));
            });
        }

        // Add Projects
        if(formData.projects.length > 0) {
            children.push(new Paragraph({ text: "\nPROJECTS", heading: "Heading2" }));
            formData.projects.forEach(proj => {
                children.push(new Paragraph({
                    children: [
                        new TextRun({ text: proj.title, bold: true }),
                        new TextRun({ text: `\n${proj.desc}`, break: 1 })
                    ]
                }));
            });
        }

        // Add Skills
        if(formData.skills.length > 0) {
            children.push(new Paragraph({ text: "\nSKILLS", heading: "Heading2" }));
            formData.skills.forEach(skill => {
                children.push(new Paragraph({
                    children: [
                        new TextRun({ text: skill.title, bold: true }),
                        new TextRun({ text: `\n${skill.desc}`, break: 1 })
                    ]
                }));
            });
        }

        const doc = new Document({
          sections: [
            {
              properties: {},
              children: children
            }
          ]
        });

        const blob = await Packer.toBlob(doc);
        saveAs(blob, "resume.docx");
    } catch (error) {
        console.error("DOCX generation failed", error);
        alert("Failed to generate DOCX");
    }
  };

  // --------------------------
  // STEP 1 → show template select page
  // --------------------------
  if (!template) return <TemplateSelectPage setTemplate={setTemplate} />;

  // --------------------------
  // STEP 2 → show builder once template chosen
  // --------------------------
  return (
    <div className="min-h-screen bg-black text-white p-4">

      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl font-bold">
          Resume Builder
        </h1>

        <div className="flex gap-2 items-center">
            {/* Zoom Controls */}
            <div className="flex items-center bg-gray-800 rounded-lg mr-4 border border-gray-700">
                <button onClick={() => setZoom(z => Math.max(z - 0.1, 0.3))} className="px-3 py-1 text-gray-300 hover:text-white">-</button>
                <span className="text-xs text-gray-400 px-2">{Math.round(zoom * 100)}%</span>
                <button onClick={() => setZoom(z => Math.min(z + 0.1, 1.5))} className="px-3 py-1 text-gray-300 hover:text-white">+</button>
            </div>

            <button
              onClick={loadDemoData}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-sm font-semibold animate-pulse"
            >
              🪄 Auto-Fill Demo
            </button>

            <button
              onClick={downloadPDF}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg text-sm"
            >
              📄 PDF
            </button>
            <button
              onClick={downloadDOCX}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-sm"
            >
              📝 DOCX
            </button>
            <button
              onClick={() => setTemplate(null)}
              className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg hover:bg-gray-700 text-sm"
            >
              Change Template
            </button>
        </div>
      </div>

      {/* Split Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* LEFT – Form */}
        <div className="bg-gray-900 p-4 rounded-xl border border-gray-800 overflow-y-scroll max-h-[88vh]">
          <ResumeForm
            formData={formData}
            setFormData={setFormData}
            template={template}
          />
        </div>

        {/* RIGHT – Live Preview */}
        <div className="bg-gray-200 text-black p-8 rounded-xl border border-gray-400 overflow-hidden relative flex justify-center items-start max-h-[88vh]">
          <div 
            className="origin-top shadow-2xl transition-transform duration-200 ease-out"
            style={{ 
                transform: `scale(${zoom})`,
                width: '210mm', 
                minHeight: '297mm'
            }}
          >
             <ResumePreview
                ref={previewRef}
                formData={formData}
                template={template}
             />
          </div>
        </div>
      </div>
    </div>
  );
}
