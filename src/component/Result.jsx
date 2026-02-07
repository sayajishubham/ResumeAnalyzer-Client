"use client";

import {
  ChevronDown,
  ChevronUp,
  AlertCircle,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { list } from "postcss";
import { useState } from "react";

export default function Result({ data }) {
  console.log(data);
  const [expandedContent, setExpandedContent] = useState("ats-parse-rate");

  const getMessage = (score) => {
    if (score > 80) return "You have a high score";
    if (score >= 60) return "You are almost there";
    if (score >= 40) return "You have a decent score but need changes";
    return "You need to work on your resume";
  };

  const getIcon = (type) => {
    switch (type) {
      case "warning":
        return <AlertCircle size={20} className="text-orange-500" />;
      case "success":
        return <CheckCircle2 size={20} className="text-teal-500" />;
      case "error":
        return <XCircle size={20} className="text-red-500" />;
      default:
        return null;
    }
  };

  const scoreWeights = {
    skills_relevance: 40,
    experience_depth: 30,
    clarity: 20,
    consistency: 10,
  };

  const scoreLabels = {
    skills_relevance: "Skills Relevance",
    experience_depth: "Experience Depth",
    clarity: "Clarity",
    consistency: "Consistency",
  };

  const breakdownArray = Object.entries(data.ResumeData.Score.breakdown).map(
    ([key, value]) => ({
      key,
      label: scoreLabels[key],
      score: value,
      max: scoreWeights[key],
      percentage: Math.round((value / scoreWeights[key]) * 100),
    }),
  );

  const contentItems = [
    {
      id: "ats-parse-rate",
      title: "ATS PARSE RATE",
      icon: "warning",
      description:
        "ATS systems scan resumes to decide if they reach recruiters.",
      progressValue: data.ResumeData.ATS.ATS_Score,
      content: {
        text: data.ResumeData.feedback.Score_Suggestion,
        list: data.ResumeData.ATS.recommendations,
      },
    },
    {
      id: "strengths",
      title: "STRENGTHS",
      icon: "success",
      description: "What your resume is doing well.",
      content: {
        list: data.ResumeData.feedback.pros,
      },
    },
    {
      id: "improvements",
      title: "AREAS FOR IMPROVEMENT",
      icon: "warning",
      description: "Sections that need attention.",
      content: {
        list: data.ResumeData.feedback.cons,
      },
    },
    {
      id: "spelling-grammar",
      title: "SPELLING & GRAMMAR",
      icon: "error",
      description: "Grammar and language consistency issues.",
      content: {
        text: data.ResumeData.feedback.grammer_Suggestion,
      },
    },
    {
      id: "missing-keywords",
      title: "MISSING ATS KEYWORDS",
      icon: "error",
      description: "Keywords missing from your resume.",
      progressValue: data.ResumeData.ATS.percentage,
      content: {
        list: data.ResumeData.ATS.missing_keywords,
      },
    },
    {
      id: "jobDesciption",
      title: "Job Description",
      icon:
        data.ResumeData.jobDesciption.percentage >= 80 ? "success" : "warning",
      progressValue: data.ResumeData.jobDesciption.percentage,
      content: {
        text: "Missing Skills",
        list: data.ResumeData.jobDesciption.missing_skills,
      },
    },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="flex h-screen justify-center">
        {/* SIDEBAR */}
        <aside className="w-80 bg-white p-8 border-r overflow-y-auto">
          <div className="text-center mb-8 pb-8 border-b">
            <h2 className="text-2xl font-bold mb-2">Your Score</h2>
            <p className="text-5xl font-bold text-orange-500">
              {data.ResumeData.Score.score}/100
            </p>
            <p className="text-gray-600">
              {getMessage(data.ResumeData.Score.score)}
            </p>
          </div>

          <div className="space-y-4">
            {breakdownArray.map((item) => (
              <div key={item.key}>
                <div className="flex justify-between text-sm mb-1">
                  <span>{item.label}</span>
                  <span className="font-medium">
                    {item.score} / {item.max}
                  </span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full">
                  <div
                    className="h-full bg-orange-500 rounded-full"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <section className="flex-1 overflow-y-auto p-8 max-w-3xl">
          <h1 className="text-2xl font-bold mb-8">CONTENT</h1>

          <div className="space-y-6">
            {contentItems.map((item) => (
              <div
                key={item.id}
                className="bg-white border rounded-xl overflow-hidden"
              >
                <button
                  onClick={() =>
                    setExpandedContent(
                      expandedContent === item.id ? null : item.id,
                    )
                  }
                  className="w-full px-6 py-4 flex justify-between items-center"
                >
                  <div className="flex items-center gap-3">
                    {getIcon(item.icon)}
                    <span className="font-bold">{item.title}</span>
                  </div>
                  {expandedContent === item.id ? (
                    <ChevronUp />
                  ) : (
                    <ChevronDown />
                  )}
                </button>

                {expandedContent === item.id && (
                  <div className="px-6 py-6 bg-gray-50 space-y-4 border-t">
                    <p>{item.description}</p>

                    {item.progressValue && (
                      <div>
                        <p className="text-sm mb-1">
                          Score: {item.progressValue}%
                        </p>
                        <div className="h-3 bg-gray-300 rounded-full">
                          <div
                            className="h-full bg-orange-500 rounded-full"
                            style={{
                              width: `${item.progressValue}%`,
                            }}
                          />
                        </div>
                      </div>
                    )}

                    {item.content?.text && (
                      <p className="font-medium bg-white p-4 rounded border">
                        {item.content.text}
                      </p>
                    )}

                    {item.content?.list && (
                      <ul className="list-disc pl-5 bg-white p-4 rounded border text-sm text-gray-700">
                        {item.content.list.map((el, i) => (
                          <li key={i}>{el}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
