import React from "react";
import {FaCloud } from "react-icons/fa";
import { SiReact, SiDotnet, SiSqlite, SiMongodb, SiPostgresql, SiKubernetes } from "react-icons/si";

interface ProjectItem {
  title: string;
  description: string;
  features: string[];
  tech: { name: string; icon: React.ReactNode }[];
  link: string;
  gradient: string;
}

const Project: React.FC = () => {
  const projectData: ProjectItem[] = [
  {
    title: "Automotive Mastermind",
    description: "S&P Global’s platform helps automotive retailers identify likely buyers. I maintained React components, fixed .NET API issues, and raised unit test coverage to 80%.",
    features: [
      "Buyer Prediction",
      "React UI Development",
      ".NET API Debugging",
      "80% Unit Test Coverage",
    ],
    tech: [
      { name: "React", icon: <SiReact /> },
      { name: ".NET", icon: <SiDotnet /> },
      { name: "MongoDB", icon: <SiMongodb /> },
      { name: "PostgreSQL", icon: <SiPostgresql /> },
      { name: "Kubernetes", icon: <SiKubernetes /> },
      { name: "GCP", icon: <FaCloud /> },
    ],
    link: "",
    gradient: "from-red-500 to-orange-500",
  },
  {
    title: "AI-Powered Hostel Grievance System",
    description:
      "Students can submit and track hostel complaints. A .NET background service uses the Gemini API to summarize each complaint, classify it by category and priority, and suggest a resolution and the department best suited to handle it.",
    features: [
      "Complaint Tracking",
      "AI Summaries",
      "Category & Priority Detection",
      "Resolution & Department Suggestions",
    ],
    tech: [
      { name: "React", icon: <SiReact /> },
      { name: ".NET", icon: <SiDotnet /> },
      { name: "SQLite", icon: <SiSqlite /> },
      { name: "Gemini API", icon: <FaCloud /> },
    ],
    link: "https://amanvirdhi.github.io/HgsReact-2026/",
    gradient: "from-cyan-500 to-blue-500",
  },
];

  return (
    <section className="h-screen bg-gradient-to-b from-white to-gray-50 flex items-center justify-center pt-16">
      <div className="container mx-auto px-5 max-w-5xl">
        {/* Header */}
        <div className="text-center mb-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Projects</span>
          </h2>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {projectData.map((project, index) => (
            <div
              key={index}
              className="group bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              {/* Gradient Header */}
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>
              
              <div className="p-5">
                {/* Title */}
                <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                
                {/* Description */}
                  <p className="text-gray-600 text-sm mb-4">
                    {project.description}
                  </p>

                {/* Features */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.features.map((feature, idx) => (
                      <span 
                        key={idx}
                        className="px-2.5 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tech Stack & Button */}
                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    {project.tech.map((t, idx) => (
                      <div key={idx} className="flex items-center gap-1 text-gray-700 text-sm">
                        <span>{t.icon}</span>
                        <span className="text-xs">{t.name}</span>
                      </div>
                    ))}
                  </div>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex shrink-0 items-center rounded-full bg-gradient-to-r ${project.gradient} px-4 py-2 text-sm font-semibold text-white hover:shadow-md`}
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Project;
