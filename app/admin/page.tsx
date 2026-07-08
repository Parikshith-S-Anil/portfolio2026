"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// Define TypeScript interfaces for the portfolio schema
interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  location: string;
  objective: string;
}

interface Skill {
  id?: string;
  name: string;
  category: string;
  icon: string;
}

interface Experience {
  company: string;
  role: string;
  duration: string;
  location: string;
  description: string[];
}

interface Project {
  title: string;
  category: string;
  description: string;
  link: string;
  image: string;
}

interface Education {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  gpa: string;
}

interface PortfolioData {
  personal: PersonalInfo;
  skills: Skill[];
  experience: Experience[];
  projects: Project[];
  education: Education[];
  achievements: string[];
}

export default function AdminDashboard() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [passcode, setPasscode] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState("bio");
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [loading, setLoading] = useState(false);

  // Form states
  const [data, setData] = useState<PortfolioData | null>(null);

  useEffect(() => {
    // Check if passcode is saved in localStorage
    const savedPasscode = localStorage.getItem("admin_passcode");
    const savedUsername = localStorage.getItem("admin_username");
    if (savedPasscode && savedUsername === "admin") {
      setUsername(savedUsername);
      setPasscode(savedPasscode);
      fetchPortfolio(savedPasscode);
    }
  }, []);

  const fetchPortfolio = async (code: string) => {
    setLoading(true);
    try {
      const res = await fetch("/api/portfolio");
      if (!res.ok) throw new Error("Failed to fetch portfolio data.");
      const jsonData = await res.json();
      
      // Assign client-side unique IDs
      const skillsWithIds = (jsonData.skills || []).map((s: any, idx: number) => ({
        ...s,
        id: s.id || `skill-${idx}-${Math.random().toString(36).substr(2, 5)}`
      }));

      setData({
        ...jsonData,
        skills: skillsWithIds
      });
      setIsAuthenticated(true);
      localStorage.setItem("admin_passcode", code);
      localStorage.setItem("admin_username", "admin");
      setError("");
    } catch (err: any) {
      setError(err.message || "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      setError("Username is required");
      return;
    }
    if (!passcode.trim()) {
      setError("Password is required");
      return;
    }

    if (username.trim() !== "admin" || passcode.trim() !== "admin@123") {
      setError("Invalid username or password");
      return;
    }

    fetchPortfolio(passcode);
  };

  const handleLogout = () => {
    localStorage.removeItem("admin_passcode");
    localStorage.removeItem("admin_username");
    setIsAuthenticated(false);
    setData(null);
    setUsername("");
    setPasscode("");
  };


  const handleSave = async () => {
    if (!data) return;
    setLoading(true);
    setSuccessMsg("");
    setError("");

    // Strip client-side temp ids
    const cleanSkills = data.skills.map(({ id, ...rest }: any) => rest);
    const payload = {
      ...data,
      skills: cleanSkills
    };

    try {
      const res = await fetch("/api/portfolio", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-passcode": passcode,
        },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || "Failed to save portfolio.");
      }

      setSuccessMsg(result.message || "Saved successfully!");
      // Clear success message after 3 seconds
      setTimeout(() => setSuccessMsg(""), 3000);
    } catch (err: any) {
      setError(err.message || "Save failed.");
    } finally {
      setLoading(false);
    }
  };

  // Export JSON
  const handleExport = () => {
    if (!data) return;
    const cleanSkills = data.skills.map(({ id, ...rest }: any) => rest);
    const payload = {
      ...data,
      skills: cleanSkills
    };
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(payload, null, 2)
    )}`;
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", jsonString);
    downloadAnchor.setAttribute("download", "portfolio.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Import JSON
  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (e.target.files && e.target.files[0]) {
      fileReader.readAsText(e.target.files[0], "UTF-8");
      fileReader.onload = (event) => {
        try {
          const parsedData = JSON.parse(event.target?.result as string);
          // Basic validation
          if (!parsedData.personal || !parsedData.skills || !parsedData.experience || !parsedData.projects) {
            alert("Invalid config file structure. Please ensure all sections are present.");
            return;
          }
          // Assign unique IDs
          parsedData.skills = (parsedData.skills || []).map((s: any, idx: number) => ({
            ...s,
            id: s.id || `skill-${idx}-${Math.random().toString(36).substr(2, 5)}`
          }));
          setData(parsedData);
          setSuccessMsg("Configuration imported successfully (unsaved). Review and hit Save.");
          setTimeout(() => setSuccessMsg(""), 5000);
        } catch (err) {
          alert("Failed to parse JSON file.");
        }
      };
    }
  };


  // Helper functions for modification
  const updatePersonalInfo = (field: keyof PersonalInfo, value: string) => {
    if (!data) return;
    setData({
      ...data,
      personal: {
        ...data.personal,
        [field]: value,
      },
    });
  };

  // Skills
  const updateSkill = (index: number, field: keyof Skill, value: string) => {
    if (!data) return;
    const updatedSkills = [...data.skills];
    updatedSkills[index] = { ...updatedSkills[index], [field]: value };
    setData({ ...data, skills: updatedSkills });
  };

  const addSkill = () => {
    if (!data) return;
    setData({
      ...data,
      skills: [{ id: `skill-new-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`, name: "New Skill", category: "Languages", icon: "" }, ...data.skills],
    });
  };



  const removeSkill = (index: number) => {
    if (!data) return;
    const updatedSkills = data.skills.filter((_, i) => i !== index);
    setData({ ...data, skills: updatedSkills });
  };

  const moveSkill = (index: number, direction: "up" | "down") => {
    if (!data) return;
    const updatedSkills = [...data.skills];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= updatedSkills.length) return;
    const temp = updatedSkills[index];
    updatedSkills[index] = updatedSkills[targetIndex];
    updatedSkills[targetIndex] = temp;
    setData({ ...data, skills: updatedSkills });
  };

  // Experience
  const updateExperience = (index: number, field: keyof Experience, value: any) => {
    if (!data) return;
    const updatedExp = [...data.experience];
    updatedExp[index] = { ...updatedExp[index], [field]: value };
    setData({ ...data, experience: updatedExp });
  };

  const addExperience = () => {
    if (!data) return;
    setData({
      ...data,
      experience: [
        ...data.experience,
        {
          company: "New Company",
          role: "Developer",
          duration: "2026 - Present",
          location: "Location",
          description: ["Key responsibility or achievement"],
        },
      ],
    });
  };

  const removeExperience = (index: number) => {
    if (!data) return;
    setData({
      ...data,
      experience: data.experience.filter((_, i) => i !== index),
    });
  };

  const moveExperience = (index: number, direction: "up" | "down") => {
    if (!data) return;
    const updatedExp = [...data.experience];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= updatedExp.length) return;
    const temp = updatedExp[index];
    updatedExp[index] = updatedExp[targetIndex];
    updatedExp[targetIndex] = temp;
    setData({ ...data, experience: updatedExp });
  };

  const updateExperienceBullet = (expIndex: number, bulletIndex: number, value: string) => {
    if (!data) return;
    const updatedExp = [...data.experience];
    const updatedBullets = [...updatedExp[expIndex].description];
    updatedBullets[bulletIndex] = value;
    updatedExp[expIndex].description = updatedBullets;
    setData({ ...data, experience: updatedExp });
  };

  const addExperienceBullet = (expIndex: number) => {
    if (!data) return;
    const updatedExp = [...data.experience];
    updatedExp[expIndex].description = [...updatedExp[expIndex].description, "New key point"];
    setData({ ...data, experience: updatedExp });
  };

  const removeExperienceBullet = (expIndex: number, bulletIndex: number) => {
    if (!data) return;
    const updatedExp = [...data.experience];
    updatedExp[expIndex].description = updatedExp[expIndex].description.filter((_, i) => i !== bulletIndex);
    setData({ ...data, experience: updatedExp });
  };

  // Projects
  const updateProject = (index: number, field: keyof Project, value: string) => {
    if (!data) return;
    const updatedProj = [...data.projects];
    updatedProj[index] = { ...updatedProj[index], [field]: value };
    setData({ ...data, projects: updatedProj });
  };

  const addProject = () => {
    if (!data) return;
    setData({
      ...data,
      projects: [
        ...data.projects,
        {
          title: "New Project",
          category: "Academic Projects",
          description: "Description of the project.",
          link: "#",
          image: "/projects/project-1.png",
        },
      ],
    });
  };

  const removeProject = (index: number) => {
    if (!data) return;
    setData({
      ...data,
      projects: data.projects.filter((_, i) => i !== index),
    });
  };

  const moveProject = (index: number, direction: "up" | "down") => {
    if (!data) return;
    const updatedProj = [...data.projects];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= updatedProj.length) return;
    const temp = updatedProj[index];
    updatedProj[index] = updatedProj[targetIndex];
    updatedProj[targetIndex] = temp;
    setData({ ...data, projects: updatedProj });
  };

  const handleProjectImageUpload = async (index: number, file: File) => {
    setLoading(true);
    setError("");
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        headers: {
          "x-admin-passcode": passcode,
        },
        body: formData,
      });

      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.error || "Failed to upload image.");
      }

      updateProject(index, "image", result.url);
      setSuccessMsg("Image uploaded successfully!");
      setTimeout(() => setSuccessMsg(""), 3000);
    } catch (err: any) {
      setError(err.message || "Upload failed.");
    } finally {
      setLoading(false);
    }
  };


  // Education
  const updateEducation = (index: number, field: keyof Education, value: string) => {
    if (!data) return;
    const updatedEdu = [...data.education];
    updatedEdu[index] = { ...updatedEdu[index], [field]: value };
    setData({ ...data, education: updatedEdu });
  };

  const addEducation = () => {
    if (!data) return;
    setData({
      ...data,
      education: [
        ...data.education,
        {
          degree: "Degree Name",
          institution: "University Name",
          location: "Location",
          duration: "2021 - 2025",
          gpa: "CGPA: 7.5/10",
        },
      ],
    });
  };

  const removeEducation = (index: number) => {
    if (!data) return;
    setData({
      ...data,
      education: data.education.filter((_, i) => i !== index),
    });
  };

  // Achievements
  const updateAchievement = (index: number, value: string) => {
    if (!data) return;
    const updatedAchievements = [...data.achievements];
    updatedAchievements[index] = value;
    setData({ ...data, achievements: updatedAchievements });
  };

  const addAchievement = () => {
    if (!data) return;
    setData({
      ...data,
      achievements: [...data.achievements, "New achievement or workshop coordinate"],
    });
  };

  const removeAchievement = (index: number) => {
    if (!data) return;
    setData({
      ...data,
      achievements: data.achievements.filter((_, i) => i !== index),
    });
  };

  if (!isAuthenticated || !data) {
    return (
      <div className="min-h-screen bg-[#030014] text-white flex items-center justify-center p-6 relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/4 w-[300px] h-[300px] bg-purple-700/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-cyan-700/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="w-full max-w-md p-8 rounded-2xl border border-purple-500/20 bg-black/40 backdrop-blur-xl shadow-2xl relative z-10">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Control Center
            </h1>
            <p className="text-gray-400 mt-2 text-sm">
              Enter credentials to unlock admin options
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-xs font-semibold text-purple-300 uppercase tracking-wider mb-2">
                User ID
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter User ID"
                className="w-full px-4 py-3 rounded-lg border border-purple-500/30 bg-black/30 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-400 transition"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-purple-300 uppercase tracking-wider mb-2">
                Password
              </label>
              <input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-lg border border-purple-500/30 bg-black/30 text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-400 transition"
              />
            </div>


            {error && (
              <div className="p-3 text-sm rounded bg-red-950/40 border border-red-500/30 text-red-300">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg font-bold text-white transition duration-300 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 active:scale-[0.98] shadow-lg shadow-purple-500/20 disabled:opacity-50"
            >
              {loading ? "Authenticating..." : "Unlock Dashboard"}
            </button>

            <div className="text-center">
              <button
                type="button"
                onClick={() => router.push("/")}
                className="text-xs text-gray-500 hover:text-gray-300 underline"
              >
                Back to portfolio
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#030014] text-white pt-24 pb-12 px-4 md:px-12 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-[10%] left-[5%] w-[400px] h-[400px] bg-purple-700/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[5%] w-[500px] h-[500px] bg-cyan-700/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header Panel */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between border border-purple-500/20 bg-black/40 backdrop-blur-xl p-6 rounded-2xl mb-8 shadow-xl">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Admin Console
            </h1>
            <p className="text-gray-400 text-sm mt-1">
              Currently editing: <strong className="text-purple-300">{data.personal.name}</strong>
            </p>
          </div>

          <div className="flex flex-wrap gap-3 mt-4 md:mt-0">
            <button
              onClick={handleSave}
              disabled={loading}
              className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 active:scale-[0.97] transition shadow-lg shadow-emerald-600/20 disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
            <button
              onClick={handleExport}
              className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-indigo-600 hover:bg-indigo-500 active:scale-[0.97] transition shadow-lg shadow-indigo-600/20"
            >
              Export JSON
            </button>
            <label className="px-5 py-2.5 rounded-lg text-sm font-semibold bg-slate-700 hover:bg-slate-600 active:scale-[0.97] transition cursor-pointer text-center">
              Import JSON
              <input
                type="file"
                accept=".json"
                onChange={handleImport}
                className="hidden"
              />
            </label>
            <button
              onClick={handleLogout}
              className="px-4 py-2.5 rounded-lg text-sm font-semibold bg-rose-950/50 hover:bg-rose-900 border border-rose-500/30 text-rose-200 transition"
            >
              Lock
            </button>
          </div>
        </div>

        {/* Status Messages */}
        {successMsg && (
          <div className="p-4 rounded-xl mb-6 bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-center animate-fade-in font-medium shadow-md">
            {successMsg}
          </div>
        )}
        {error && (
          <div className="p-4 rounded-xl mb-6 bg-rose-950/40 border border-rose-500/30 text-rose-300 text-center font-medium shadow-md">
            {error}
          </div>
        )}

        {/* Dashboard Content split into Sidebar Tabs & Forms */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Nav */}
          <div className="lg:col-span-1 flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-2 border border-purple-500/10 bg-black/20 backdrop-blur-md p-3 rounded-2xl h-fit">
            {[
              { id: "bio", label: "Personal Bio" },
              { id: "skills", label: "Skills Badges" },
              { id: "experience", label: "Work Experience" },
              { id: "projects", label: "Projects Grid" },
              { id: "education", label: "Education Details" },
              { id: "achievements", label: "Accomplishments" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold whitespace-nowrap transition duration-250 ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-purple-900/60 to-cyan-900/60 border-l-4 border-cyan-400 text-white"
                    : "text-gray-400 hover:text-white hover:bg-purple-950/10"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Form Editor panel */}
          <div className="lg:col-span-3 border border-purple-500/20 bg-black/40 backdrop-blur-xl p-8 rounded-2xl shadow-xl min-h-[500px]">
            {/* PERSONAL BIO TAB */}
            {activeTab === "bio" && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold border-b border-purple-500/20 pb-3 text-cyan-300">
                  Profile Details
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs text-gray-400 font-semibold mb-2">FULL NAME</label>
                    <input
                      type="text"
                      value={data.personal.name}
                      onChange={(e) => updatePersonalInfo("name", e.target.value)}
                      className="w-full px-4 py-2.5 rounded bg-black/30 border border-purple-500/20 text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 font-semibold mb-2">PROFESSIONAL TITLE</label>
                    <input
                      type="text"
                      value={data.personal.title}
                      onChange={(e) => updatePersonalInfo("title", e.target.value)}
                      className="w-full px-4 py-2.5 rounded bg-black/30 border border-purple-500/20 text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 font-semibold mb-2">EMAIL ADDRESS</label>
                    <input
                      type="email"
                      value={data.personal.email}
                      onChange={(e) => updatePersonalInfo("email", e.target.value)}
                      className="w-full px-4 py-2.5 rounded bg-black/30 border border-purple-500/20 text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 font-semibold mb-2">PHONE NUMBER</label>
                    <input
                      type="text"
                      value={data.personal.phone}
                      onChange={(e) => updatePersonalInfo("phone", e.target.value)}
                      className="w-full px-4 py-2.5 rounded bg-black/30 border border-purple-500/20 text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 font-semibold mb-2">LINKEDIN URL</label>
                    <input
                      type="text"
                      value={data.personal.linkedin}
                      onChange={(e) => updatePersonalInfo("linkedin", e.target.value)}
                      className="w-full px-4 py-2.5 rounded bg-black/30 border border-purple-500/20 text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 font-semibold mb-2">GITHUB URL</label>
                    <input
                      type="text"
                      value={data.personal.github}
                      onChange={(e) => updatePersonalInfo("github", e.target.value)}
                      className="w-full px-4 py-2.5 rounded bg-black/30 border border-purple-500/20 text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs text-gray-400 font-semibold mb-2">LOCATION (CITY, STATE)</label>
                    <input
                      type="text"
                      value={data.personal.location}
                      onChange={(e) => updatePersonalInfo("location", e.target.value)}
                      className="w-full px-4 py-2.5 rounded bg-black/30 border border-purple-500/20 text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-xs text-gray-400 font-semibold mb-2">CAREER OBJECTIVE</label>
                    <textarea
                      rows={5}
                      value={data.personal.objective}
                      onChange={(e) => updatePersonalInfo("objective", e.target.value)}
                      className="w-full px-4 py-2.5 rounded bg-black/30 border border-purple-500/20 text-white focus:outline-none focus:border-cyan-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* SKILLS TAB */}
            {activeTab === "skills" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-purple-500/20 pb-3">
                  <h2 className="text-xl font-bold text-cyan-300">Skill Badges</h2>
                  <button
                    onClick={addSkill}
                    className="px-3 py-1.5 rounded bg-purple-800 hover:bg-purple-700 text-xs font-bold transition"
                  >
                    + Add New Skill
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-purple-500/10 text-gray-400 font-semibold">
                        <th className="py-2.5 px-3">Name</th>
                        <th className="py-2.5 px-3">Category</th>
                        <th className="py-2.5 px-3">Icon (React-Icon ID or filename)</th>
                        <th className="py-2.5 px-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.skills.map((skill, index) => (
                        <tr key={skill.id} className="border-b border-purple-500/10 hover:bg-purple-950/5">

                          <td className="py-2.5 px-3">
                            <input
                              type="text"
                              value={skill.name}
                              onChange={(e) => updateSkill(index, "name", e.target.value)}
                              className="w-full bg-transparent border-b border-transparent focus:border-cyan-500 focus:outline-none py-1 text-white"
                            />
                          </td>
                          <td className="py-2.5 px-3">
                            <select
                              value={skill.category}
                              onChange={(e) => updateSkill(index, "category", e.target.value)}
                              className="bg-slate-900 border border-purple-500/20 rounded py-1 px-2 text-white text-xs focus:outline-none"
                            >
                              <option value="Languages">Languages</option>
                              <option value="Frameworks">Frameworks & Tools</option>
                              <option value="Web Technologies">Web Technologies</option>
                              <option value="Databases">Databases</option>
                              <option value="Soft Skills">Soft Skills</option>
                            </select>
                          </td>
                          <td className="py-2.5 px-3">
                            <input
                              type="text"
                              value={skill.icon}
                              onChange={(e) => updateSkill(index, "icon", e.target.value)}
                              placeholder="SiCsharp / css.png"
                              className="w-full bg-transparent border-b border-transparent focus:border-cyan-500 focus:outline-none py-1 text-xs text-gray-300 font-mono"
                            />
                          </td>
                          <td className="py-2.5 px-3 text-right space-x-1.5">
                            <button
                              disabled={index === 0}
                              onClick={() => moveSkill(index, "up")}
                              className="p-1.5 rounded hover:bg-slate-800 disabled:opacity-30 text-xs"
                              title="Move Up"
                            >
                              ▲
                            </button>
                            <button
                              disabled={index === data.skills.length - 1}
                              onClick={() => moveSkill(index, "down")}
                              className="p-1.5 rounded hover:bg-slate-800 disabled:opacity-30 text-xs"
                              title="Move Down"
                            >
                              ▼
                            </button>
                            <button
                              onClick={() => removeSkill(index)}
                              className="p-1.5 rounded hover:bg-rose-950 text-rose-400 text-xs font-semibold"
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* WORK EXPERIENCE TAB */}
            {activeTab === "experience" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-purple-500/20 pb-3">
                  <h2 className="text-xl font-bold text-cyan-300">Work Experience</h2>
                  <button
                    onClick={addExperience}
                    className="px-3 py-1.5 rounded bg-purple-800 hover:bg-purple-700 text-xs font-bold transition"
                  >
                    + Add Experience
                  </button>
                </div>

                <div className="space-y-8">
                  {data.experience.map((exp, index) => (
                    <div
                      key={index}
                      className="p-6 rounded-xl border border-purple-500/10 bg-purple-950/5 relative space-y-4"
                    >
                      <div className="absolute top-4 right-4 flex items-center gap-1.5">
                        <button
                          disabled={index === 0}
                          onClick={() => moveExperience(index, "up")}
                          className="px-2 py-1 rounded bg-slate-800 text-xs disabled:opacity-30"
                        >
                          Move Up
                        </button>
                        <button
                          disabled={index === data.experience.length - 1}
                          onClick={() => moveExperience(index, "down")}
                          className="px-2 py-1 rounded bg-slate-800 text-xs disabled:opacity-30"
                        >
                          Move Down
                        </button>
                        <button
                          onClick={() => removeExperience(index)}
                          className="px-3 py-1 rounded bg-rose-950 hover:bg-rose-900 border border-rose-500/20 text-xs font-bold text-rose-300"
                        >
                          Delete
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                        <div>
                          <label className="block text-xs text-gray-400 font-semibold mb-1">COMPANY NAME</label>
                          <input
                            type="text"
                            value={exp.company}
                            onChange={(e) => updateExperience(index, "company", e.target.value)}
                            className="w-full px-3 py-2 rounded bg-black/30 border border-purple-500/20 text-white focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-400 font-semibold mb-1">JOB ROLE / POSITION</label>
                          <input
                            type="text"
                            value={exp.role}
                            onChange={(e) => updateExperience(index, "role", e.target.value)}
                            className="w-full px-3 py-2 rounded bg-black/30 border border-purple-500/20 text-white focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-400 font-semibold mb-1">DURATION</label>
                          <input
                            type="text"
                            value={exp.duration}
                            onChange={(e) => updateExperience(index, "duration", e.target.value)}
                            className="w-full px-3 py-2 rounded bg-black/30 border border-purple-500/20 text-white focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-400 font-semibold mb-1">LOCATION</label>
                          <input
                            type="text"
                            value={exp.location}
                            onChange={(e) => updateExperience(index, "location", e.target.value)}
                            className="w-full px-3 py-2 rounded bg-black/30 border border-purple-500/20 text-white focus:outline-none"
                          />
                        </div>
                      </div>

                      {/* Bullet Description list */}
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <label className="block text-xs text-gray-400 font-semibold">RESPONSIBILITIES & HIGHLIGHTS</label>
                          <button
                            onClick={() => addExperienceBullet(index)}
                            className="text-xs text-cyan-400 hover:underline"
                          >
                            + Add Bullet Point
                          </button>
                        </div>
                        {exp.description.map((bullet, bIndex) => (
                          <div key={bIndex} className="flex gap-2 items-center">
                            <input
                              type="text"
                              value={bullet}
                              onChange={(e) => updateExperienceBullet(index, bIndex, e.target.value)}
                              className="flex-1 px-3 py-2 rounded bg-black/30 border border-purple-500/20 text-white text-sm focus:outline-none"
                            />
                            <button
                              onClick={() => removeExperienceBullet(index, bIndex)}
                              className="px-2 py-2 rounded bg-slate-800 text-rose-400 text-sm"
                              title="Delete Bullet"
                            >
                              ✖
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PROJECTS GRID TAB */}
            {activeTab === "projects" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-purple-500/20 pb-3">
                  <h2 className="text-xl font-bold text-cyan-300">Projects Grid</h2>
                  <button
                    onClick={addProject}
                    className="px-3 py-1.5 rounded bg-purple-800 hover:bg-purple-700 text-xs font-bold transition"
                  >
                    + Add Project
                  </button>
                </div>

                <div className="space-y-8">
                  {data.projects.map((proj, index) => (
                    <div
                      key={index}
                      className="p-6 rounded-xl border border-purple-500/10 bg-purple-950/5 relative space-y-4"
                    >
                      <div className="absolute top-4 right-4 flex items-center gap-1.5">
                        <button
                          disabled={index === 0}
                          onClick={() => moveProject(index, "up")}
                          className="px-2 py-1 rounded bg-slate-800 text-xs disabled:opacity-30"
                        >
                          Move Up
                        </button>
                        <button
                          disabled={index === data.projects.length - 1}
                          onClick={() => moveProject(index, "down")}
                          className="px-2 py-1 rounded bg-slate-800 text-xs disabled:opacity-30"
                        >
                          Move Down
                        </button>
                        <button
                          onClick={() => removeProject(index)}
                          className="px-3 py-1 rounded bg-rose-950 hover:bg-rose-900 border border-rose-500/20 text-xs font-bold text-rose-300"
                        >
                          Delete
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                        <div>
                          <label className="block text-xs text-gray-400 font-semibold mb-1">PROJECT TITLE</label>
                          <input
                            type="text"
                            value={proj.title}
                            onChange={(e) => updateProject(index, "title", e.target.value)}
                            className="w-full px-3 py-2 rounded bg-black/30 border border-purple-500/20 text-white focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-400 font-semibold mb-1">PROJECT CATEGORY</label>
                          <select
                            value={proj.category}
                            onChange={(e) => updateProject(index, "category", e.target.value)}
                            className="w-full px-3 py-2 rounded bg-slate-900 border border-purple-500/20 text-white focus:outline-none"
                          >
                            <option value="AI-Assisted Projects">AI-Assisted Projects</option>
                            <option value="Internship Projects">Internship Projects</option>
                            <option value="Academic Projects">Academic Projects</option>
                            <option value="General Projects">General Projects</option>
                          </select>

                        </div>
                        <div>
                          <label className="block text-xs text-gray-400 font-semibold mb-1">DEMO / DETAILS LINK</label>
                          <input
                            type="text"
                            value={proj.link}
                            onChange={(e) => updateProject(index, "link", e.target.value)}
                            className="w-full px-3 py-2 rounded bg-black/30 border border-purple-500/20 text-white focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-400 font-semibold mb-1">PROJECT IMAGE</label>
                          <div className="flex items-center gap-3">
                            {proj.image && (
                              <img
                                src={proj.image}
                                alt="Preview"
                                className="w-12 h-12 object-cover rounded border border-purple-500/30 shrink-0"
                                onError={(e) => {
                                  (e.target as HTMLImageElement).style.display = "none";
                                }}
                              />
                            )}
                            <div className="flex-1 space-y-1.5">
                              <input
                                type="text"
                                value={proj.image}
                                onChange={(e) => updateProject(index, "image", e.target.value)}
                                placeholder="/projects/project-1.png"
                                className="w-full px-3 py-1.5 rounded bg-black/30 border border-purple-500/20 text-white text-xs focus:outline-none"
                              />
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                  if (e.target.files && e.target.files[0]) {
                                    handleProjectImageUpload(index, e.target.files[0]);
                                  }
                                }}
                                className="w-full text-xs text-gray-400 cursor-pointer file:mr-2 file:py-1 file:px-2.5 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-purple-950/60 file:text-purple-300 hover:file:bg-purple-900 transition"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="md:col-span-2">
                          <label className="block text-xs text-gray-400 font-semibold mb-1">DESCRIPTION</label>
                          <textarea
                            rows={3}
                            value={proj.description}
                            onChange={(e) => updateProject(index, "description", e.target.value)}
                            className="w-full px-3 py-2 rounded bg-black/30 border border-purple-500/20 text-white focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* EDUCATION DETAILS TAB */}
            {activeTab === "education" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-purple-500/20 pb-3">
                  <h2 className="text-xl font-bold text-cyan-300">Education Details</h2>
                  <button
                    onClick={addEducation}
                    className="px-3 py-1.5 rounded bg-purple-800 hover:bg-purple-700 text-xs font-bold transition"
                  >
                    + Add Education
                  </button>
                </div>

                <div className="space-y-6">
                  {data.education.map((edu, index) => (
                    <div
                      key={index}
                      className="p-6 rounded-xl border border-purple-500/10 bg-purple-950/5 relative space-y-4"
                    >
                      <button
                        onClick={() => removeEducation(index)}
                        className="absolute top-4 right-4 px-3 py-1 rounded bg-rose-950 hover:bg-rose-900 border border-rose-500/20 text-xs font-bold text-rose-300"
                      >
                        Delete
                      </button>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                        <div>
                          <label className="block text-xs text-gray-400 font-semibold mb-1">DEGREE / QUALIFICATION</label>
                          <input
                            type="text"
                            value={edu.degree}
                            onChange={(e) => updateEducation(index, "degree", e.target.value)}
                            className="w-full px-3 py-2 rounded bg-black/30 border border-purple-500/20 text-white focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-400 font-semibold mb-1">INSTITUTION</label>
                          <input
                            type="text"
                            value={edu.institution}
                            onChange={(e) => updateEducation(index, "institution", e.target.value)}
                            className="w-full px-3 py-2 rounded bg-black/30 border border-purple-500/20 text-white focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-400 font-semibold mb-1">DURATION</label>
                          <input
                            type="text"
                            value={edu.duration}
                            onChange={(e) => updateEducation(index, "duration", e.target.value)}
                            className="w-full px-3 py-2 rounded bg-black/30 border border-purple-500/20 text-white focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-400 font-semibold mb-1">GRADE / CGPA</label>
                          <input
                            type="text"
                            value={edu.gpa}
                            onChange={(e) => updateEducation(index, "gpa", e.target.value)}
                            className="w-full px-3 py-2 rounded bg-black/30 border border-purple-500/20 text-white focus:outline-none"
                          />
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-xs text-gray-400 font-semibold mb-1">LOCATION</label>
                          <input
                            type="text"
                            value={edu.location}
                            onChange={(e) => updateEducation(index, "location", e.target.value)}
                            className="w-full px-3 py-2 rounded bg-black/30 border border-purple-500/20 text-white focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ACCOMPLISHMENTS TAB */}
            {activeTab === "achievements" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-purple-500/20 pb-3">
                  <h2 className="text-xl font-bold text-cyan-300">Achievements & Accomplishments</h2>
                  <button
                    onClick={addAchievement}
                    className="px-3 py-1.5 rounded bg-purple-800 hover:bg-purple-700 text-xs font-bold transition"
                  >
                    + Add Achievement
                  </button>
                </div>

                <div className="space-y-3">
                  {data.achievements.map((ach, index) => (
                    <div key={index} className="flex gap-2 items-center">
                      <input
                        type="text"
                        value={ach}
                        onChange={(e) => updateAchievement(index, e.target.value)}
                        className="flex-1 px-4 py-2.5 rounded bg-black/30 border border-purple-500/20 text-white text-sm focus:outline-none"
                      />
                      <button
                        onClick={() => removeAchievement(index)}
                        className="px-3 py-2.5 rounded bg-slate-800 text-rose-400 text-sm"
                        title="Delete"
                      >
                        ✖
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}


            {/* Bottom Save Button */}
            <div className="mt-8 pt-6 border-t border-purple-500/25 flex justify-end">
              <button
                onClick={handleSave}
                disabled={loading}
                className="px-6 py-2.5 rounded-lg font-bold text-white transition duration-200 bg-emerald-600 hover:bg-emerald-500 active:scale-[0.97] shadow-lg shadow-emerald-600/25 disabled:opacity-50"
              >
                {loading ? "Saving Changes..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
