import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import storage from "../../utils/storage";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("home");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");

  // Profile Form State
  const [profileForm, setProfileForm] = useState({
    location: "",
    phone: "",
    linkedin: "",
    github: "",
    portfolio: "",
    skills: ""
  });

  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const token = storage.getItem("byan:token");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    if (!token) {
      setError("Please login to view dashboard");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/profile", {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) {
        setUser(data);
        setProfileForm({
          location: data.profile?.location || "",
          phone: data.profile?.phone || "",
          linkedin: data.profile?.linkedin || "",
          github: data.profile?.github || "",
          portfolio: data.profile?.portfolio || "",
          skills: data.profile?.skills?.join(", ") || ""
        });
      } else {
        setError(data.error || "Failed to load profile");
      }
    } catch (err) {
      setError("Failed to connect to server");
    } finally {
      setLoading(false);
    }
  };

  const handleProfileUpdate = async () => {
    setMsg("");
    try {
      const updatedProfile = {
        ...profileForm,
        skills: profileForm.skills.split(",").map(s => s.trim()).filter(Boolean)
      };

      const res = await fetch("http://localhost:5000/profile", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ profile: updatedProfile })
      });

      const data = await res.json();
      if (res.ok) {
        setUser(data);
        setMsg("Profile updated successfully! ✅");
      } else {
        setMsg(data.error || "Update failed ❌");
      }
    } catch (err) {
      setMsg("Something went wrong ❌");
    }
  };

  const handleResumeUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("resume", file);

    setUploading(true);
    setMsg("");

    try {
      const res = await fetch("http://localhost:5000/profile/resume", {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: formData
      });

      const data = await res.json();
      if (res.ok) {
        setUser(data);
        setMsg("Resume uploaded successfully! 📄");
      } else {
        setMsg(data.error || "Upload failed ❌");
      }
    } catch (err) {
      setMsg("Upload error ❌");
    } finally {
      setUploading(false);
    }
  };

  const calculateCompletion = () => {
    if (!user) return 0;
    let score = 0;
    if (user.name) score += 10;
    if (user.email) score += 10;
    if (user.profile?.phone) score += 10;
    if (user.profile?.location) score += 10;
    if (user.profile?.linkedin) score += 10;
    if (user.profile?.github) score += 10;
    if (user.profile?.skills?.length > 0) score += 20;
    if (user.resume?.path) score += 20;
    return score;
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center text-white bg-black">Loading...</div>;
  if (error) return <div className="min-h-screen flex items-center justify-center text-red-500 bg-black">{error}</div>;

  const completion = calculateCompletion();

  return (
    <div className="min-h-screen bg-black text-white font-sans flex flex-col md:flex-row">
      
      {/* SIDEBAR */}
      <aside className="w-full md:w-64 bg-gray-900 border-r border-gray-800 flex-shrink-0">
        <div className="p-6 border-b border-gray-800">
           <h2 className="text-xl font-bold text-cyan-400">Dashboard</h2>
        </div>
        <nav className="p-4 space-y-2">
           <button onClick={()=>setActiveTab("home")} className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${activeTab === "home" ? "bg-cyan-900/30 text-cyan-400 border border-cyan-800" : "hover:bg-gray-800 text-gray-400"}`}>
             🏠 Overview
           </button>
           <button onClick={()=>setActiveTab("profile")} className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${activeTab === "profile" ? "bg-cyan-900/30 text-cyan-400 border border-cyan-800" : "hover:bg-gray-800 text-gray-400"}`}>
             👤 Edit Profile
           </button>
           <button onClick={()=>setActiveTab("resume")} className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${activeTab === "resume" ? "bg-cyan-900/30 text-cyan-400 border border-cyan-800" : "hover:bg-gray-800 text-gray-400"}`}>
             📄 Resume
           </button>
           <button onClick={()=>setActiveTab("applications")} className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${activeTab === "applications" ? "bg-cyan-900/30 text-cyan-400 border border-cyan-800" : "hover:bg-gray-800 text-gray-400"}`}>
             🚀 Applications
           </button>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-8 overflow-y-auto">
        
        {/* HEADER */}
        <header className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
           <div>
              <h1 className="text-3xl font-bold">Hi, {user.name?.split(" ")[0]} 👋</h1>
              <p className="text-gray-400 mt-1">Here is what’s happening with your job search.</p>
           </div>
           
           <div className="bg-gray-900 p-4 rounded-xl border border-gray-800 w-full md:w-auto min-w-[250px]">
              <div className="flex justify-between text-sm mb-2">
                 <span className="text-gray-400">Profile Completion</span>
                 <span className="text-cyan-400 font-bold">{completion}%</span>
              </div>
              <div className="w-full bg-gray-800 rounded-full h-2">
                 <div className="bg-cyan-500 h-2 rounded-full transition-all duration-500" style={{ width: `${completion}%` }}></div>
              </div>
              {completion < 100 && <p className="text-xs text-gray-500 mt-2">Add details to reach 100%</p>}
           </div>
        </header>

        {msg && <div className="mb-6 p-4 bg-gray-900 border border-cyan-900 text-cyan-400 rounded-lg">{msg}</div>}

        {/* HOME TAB */}
        {activeTab === "home" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl hover:border-cyan-800 transition-colors">
                <h3 className="text-lg font-semibold text-gray-300 mb-2">Total Applications</h3>
                <p className="text-4xl font-bold text-white">{user.applications?.length || 0}</p>
                <p className="text-sm text-gray-500 mt-2">Active job applications</p>
             </div>
             
             <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl hover:border-cyan-800 transition-colors">
                <h3 className="text-lg font-semibold text-gray-300 mb-2">Saved Opportunities</h3>
                <p className="text-4xl font-bold text-white">{user.savedJobs?.length || 0}</p>
                <p className="text-sm text-gray-500 mt-2">Jobs you bookmarked</p>
             </div>

             <div className="bg-gray-900 border border-gray-800 p-6 rounded-xl hover:border-cyan-800 transition-colors cursor-pointer" onClick={()=>setActiveTab("resume")}>
                <h3 className="text-lg font-semibold text-gray-300 mb-2">Resume Status</h3>
                {user.resume?.path ? (
                    <div>
                        <p className="text-green-400 font-bold mb-1">Uploaded ✅</p>
                        <p className="text-xs text-gray-500 truncate">{user.resume.filename}</p>
                    </div>
                ) : (
                    <p className="text-red-400 font-bold">Missing ❌</p>
                )}
                <p className="text-sm text-gray-500 mt-2 underline decoration-gray-600">Manage Resume →</p>
             </div>
          </div>
        )}

        {/* PROFILE TAB */}
        {activeTab === "profile" && (
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 max-w-3xl">
                <h2 className="text-2xl font-bold mb-6">Edit Profile</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                        <label className="block text-gray-400 text-sm mb-2">Location</label>
                        <input className="w-full bg-black border border-gray-800 rounded-lg p-3 text-white focus:border-cyan-500 outline-none" 
                            value={profileForm.location} onChange={e=>setProfileForm({...profileForm, location:e.target.value})} placeholder="e.g. Mumbai, India" />
                    </div>
                    <div>
                        <label className="block text-gray-400 text-sm mb-2">Phone</label>
                        <input className="w-full bg-black border border-gray-800 rounded-lg p-3 text-white focus:border-cyan-500 outline-none" 
                            value={profileForm.phone} onChange={e=>setProfileForm({...profileForm, phone:e.target.value})} placeholder="+91 9999999999" />
                    </div>
                </div>

                <div className="space-y-6">
                    <div>
                        <label className="block text-gray-400 text-sm mb-2">LinkedIn URL</label>
                        <input className="w-full bg-black border border-gray-800 rounded-lg p-3 text-white focus:border-cyan-500 outline-none" 
                            value={profileForm.linkedin} onChange={e=>setProfileForm({...profileForm, linkedin:e.target.value})} placeholder="https://linkedin.com/in/..." />
                    </div>
                    <div>
                        <label className="block text-gray-400 text-sm mb-2">GitHub URL</label>
                        <input className="w-full bg-black border border-gray-800 rounded-lg p-3 text-white focus:border-cyan-500 outline-none" 
                            value={profileForm.github} onChange={e=>setProfileForm({...profileForm, github:e.target.value})} placeholder="https://github.com/..." />
                    </div>
                    <div>
                        <label className="block text-gray-400 text-sm mb-2">Portfolio URL</label>
                        <input className="w-full bg-black border border-gray-800 rounded-lg p-3 text-white focus:border-cyan-500 outline-none" 
                            value={profileForm.portfolio} onChange={e=>setProfileForm({...profileForm, portfolio:e.target.value})} placeholder="https://myportfolio.com" />
                    </div>
                    <div>
                        <label className="block text-gray-400 text-sm mb-2">Skills (comma separated)</label>
                        <textarea className="w-full bg-black border border-gray-800 rounded-lg p-3 text-white focus:border-cyan-500 outline-none" rows={3}
                            value={profileForm.skills} onChange={e=>setProfileForm({...profileForm, skills:e.target.value})} placeholder="React, Node.js, Python..." />
                    </div>
                </div>

                <div className="mt-8">
                    <button onClick={handleProfileUpdate} className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-lg font-bold transition-colors">
                        Save Changes
                    </button>
                </div>
            </div>
        )}

        {/* RESUME TAB */}
        {activeTab === "resume" && (
             <div className="bg-gray-900 border border-gray-800 rounded-xl p-8 max-w-3xl">
                <h2 className="text-2xl font-bold mb-6">Manage Resume</h2>

                <div className="border-2 border-dashed border-gray-700 rounded-xl p-12 text-center hover:border-cyan-500 transition-colors">
                    <div className="text-6xl mb-4">📄</div>
                    {user.resume?.path ? (
                        <div className="mb-6">
                            <h3 className="text-xl font-bold text-white mb-1">{user.resume.filename}</h3>
                            <p className="text-gray-500 text-sm">Uploaded on {new Date(user.resume.uploadDate).toLocaleDateString()}</p>
                            
                            <div className="flex justify-center gap-4 mt-4">
                                <a href={`http://localhost:5000/${user.resume.path.replace(/\\/g, "/")}`} target="_blank" rel="noreferrer" 
                                   className="text-cyan-400 hover:underline">
                                   Download Resume
                                </a>
                            </div>
                        </div>
                    ) : (
                        <p className="text-gray-400 mb-6">No resume uploaded yet.</p>
                    )}

                    <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleResumeUpload} 
                        className="hidden" 
                        accept=".pdf,.docx"
                    />
                    
                    <button 
                        onClick={() => fileInputRef.current.click()}
                        disabled={uploading}
                        className="bg-white text-black px-6 py-3 rounded-lg font-bold hover:bg-gray-200 transition-colors"
                    >
                        {uploading ? "Uploading..." : (user.resume?.path ? "Replace Resume" : "Upload Resume")}
                    </button>
                    <p className="text-xs text-gray-500 mt-4">Supported formats: PDF, DOCX (Max 5MB)</p>
                </div>
             </div>
        )}

        {/* APPLICATIONS TAB */}
        {activeTab === "applications" && (
             <div className="bg-gray-900 border border-gray-800 rounded-xl p-8">
                <h2 className="text-2xl font-bold mb-6">My Applications</h2>
                
                {user.applications?.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                        <p>You haven't applied to any jobs yet.</p>
                        <button className="mt-4 text-cyan-400 hover:underline">Browse Opportunities</button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {user.applications.map((app, i) => (
                            <div key={i} className="flex justify-between items-center bg-black p-4 rounded-lg border border-gray-800">
                                <div>
                                    <h3 className="font-bold text-white">Job ID: {app.jobId}</h3>
                                    <p className="text-sm text-gray-500">Applied on {new Date(app.appliedAt).toLocaleDateString()}</p>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                                    app.status === 'applied' ? 'bg-blue-900/50 text-blue-400' :
                                    app.status === 'rejected' ? 'bg-red-900/50 text-red-400' :
                                    'bg-green-900/50 text-green-400'
                                }`}>
                                    {app.status}
                                </span>
                            </div>
                        ))}
                    </div>
                )}
             </div>
        )}

      </main>
    </div>
  );
}
