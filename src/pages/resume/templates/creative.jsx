import React from "react";

export default function CreativeTemplate({ data }) {
  return (
    <div className="h-full w-full bg-white text-gray-800 font-sans relative" style={{ minHeight: "297mm" }}>
      
      {/* Top Banner */}
      <div className="bg-purple-700 h-40 w-full absolute top-0 left-0 z-0"></div>

      <div className="relative z-10 p-12">
          
          {/* Header Card */}
          <div className="bg-white shadow-xl p-8 rounded-lg mb-10 border-l-8 border-purple-500">
              <h1 className="text-5xl font-extrabold text-gray-900 mb-2">{data.personal.name || "YOUR NAME"}</h1>
              <div className="flex flex-wrap gap-4 text-sm font-medium text-purple-700 mt-4">
                  {data.personal.email && <span>📧 {data.personal.email}</span>}
                  {data.personal.phone && <span>📱 {data.personal.phone}</span>}
                  {data.personal.location && <span>📍 {data.personal.location}</span>}
                  {data.personal.linkedin && <span>🔗 LinkedIn</span>}
              </div>
          </div>

          <div className="grid grid-cols-12 gap-8">
              
              {/* Main Column */}
              <div className="col-span-8 space-y-8">
                  
                  {/* Summary */}
                  {(data.summary || !data.hasData) && (
                      <div className="bg-purple-50 p-6 rounded-lg border border-purple-100">
                          <h2 className="text-xl font-bold text-purple-800 mb-2">ABOUT ME</h2>
                          <p className="text-gray-700 leading-relaxed text-left break-words">
                              {data.summary || <span className="text-gray-400 italic">Add your professional profile...</span>}
                          </p>
                      </div>
                  )}

                  {/* Experience */}
                  {(data.experience?.length > 0 || !data.hasData) && (
                      <div>
                          <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-purple-200 inline-block">EXPERIENCE</h2>
                          <div className="space-y-6">
                              {data.experience?.length > 0 ? data.experience.map((exp, i) => (
                                  <div key={i} className="relative pl-6 border-l-2 border-purple-300">
                                      <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-purple-500"></div>
                                      <h3 className="font-bold text-xl text-gray-800">{exp.title}</h3>
                                      <p className="text-sm text-gray-600 mb-2 mt-1 whitespace-pre-wrap text-left break-words">{exp.desc}</p>
                                  </div>
                              )) : (
                                  <div className="text-gray-400 italic text-sm">Add experience details...</div>
                              )}
                          </div>
                      </div>
                  )}

                   {/* Projects */}
                   {(data.projects?.length > 0 || !data.hasData) && (
                      <div>
                          <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b-2 border-purple-200 inline-block">PROJECTS</h2>
                          <div className="grid grid-cols-1 gap-4">
                              {data.projects?.length > 0 ? data.projects.map((proj, i) => (
                                  <div key={i} className="bg-white border border-gray-200 p-4 rounded hover:shadow-md transition-shadow">
                                      <h3 className="font-bold text-lg text-purple-700">{proj.title}</h3>
                                      <p className="text-sm text-gray-600 mt-2 text-left break-words">{proj.desc}</p>
                                  </div>
                              )) : (
                                  <div className="text-gray-400 italic text-sm">Add projects...</div>
                              )}
                          </div>
                      </div>
                  )}
              </div>

              {/* Sidebar Column */}
              <div className="col-span-4 space-y-8">
                  
                  {/* Skills */}
                  {data.skills?.length > 0 && (
                      <div>
                          <h2 className="text-xl font-bold text-gray-900 mb-4 border-b-2 border-purple-200 inline-block">SKILLS</h2>
                          <div className="flex flex-wrap gap-2">
                              {data.skills.map((skill, i) => (
                                  <span key={i} className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-semibold">
                                      {skill.title}
                                  </span>
                              ))}
                          </div>
                      </div>
                  )}

                  {/* Education */}
                  {data.education?.length > 0 && (
                      <div>
                          <h2 className="text-xl font-bold text-gray-900 mb-4 border-b-2 border-purple-200 inline-block">EDUCATION</h2>
                          <div className="space-y-4">
                              {data.education.map((edu, i) => (
                                  <div key={i}>
                                      <h3 className="font-bold text-gray-800">{edu.title}</h3>
                                      <p className="text-sm text-gray-500 italic">{edu.desc}</p>
                                  </div>
                              ))}
                          </div>
                      </div>
                  )}

              </div>
          </div>

      </div>
    </div>
  );
}
