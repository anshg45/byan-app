import { Document, Packer, Paragraph, TextRun } from "docx";
import { saveAs } from "file-saver";

export const generateDOCX = async (formData, templateName = "resume") => {
  const sections = [];

  const addTitle = (title) => {
    sections.push(
      new Paragraph({
        children: [
          new TextRun({ text: title, bold: true, size: 28 }),
        ],
        spacing: { after: 200 },
      })
    );
  };

  const addEntry = (label, value) => {
    if (!value) return;
    sections.push(
      new Paragraph({
        children: [
          new TextRun({ text: label + ": ", bold: true }),
          new TextRun({ text: value }),
        ],
        spacing: { after: 150 },
      })
    );
  };

  addTitle("Personal Information");
  addEntry("Name", formData.personal.name);
  addEntry("Email", formData.personal.email);
  addEntry("Phone", formData.personal.phone);
  addEntry("LinkedIn", formData.personal.linkedin);
  addEntry("GitHub", formData.personal.github);
  addEntry("Portfolio", formData.personal.portfolio);

  const addGroup = (title, items) => {
    if (!items?.length) return;
    addTitle(title);
    items.forEach((i) => {
      addEntry(i.title, i.desc);
    });
  };

  addGroup("Education", formData.education);
  addGroup("Experience", formData.experience);
  addGroup("Projects", formData.projects);
  addGroup("Achievements", formData.achievements);

  if (formData.skills?.length) {
    addTitle("Skills");
    addEntry("Skills", formData.skills.map(s => s.title).join(", "));
  }

  const doc = new Document({ sections: [{ children: sections }] });

  const buffer = await Packer.toBlob(doc);
  saveAs(buffer, `${templateName}.docx`);
};
