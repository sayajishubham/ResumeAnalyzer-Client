import Footer from "@/component/Footer";
import Result from "@/component/Result";
import api from "@/utils/api";
import axios from "axios";
import { ChevronDown, ClockFading, Loader, Lock } from "lucide-react";
import { useRef, useState } from "react";
export default function Home() {
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [analysisResult, setanalysisResult] = useState(null);
  const fileInputRef = useRef(null);
  const isAnalyzed = !!analysisResult;

  const handleFileUpload = async (file) => {
    if (!file) return;

    const validTypes = ["application/pdf"];

    if (!validTypes.includes(file.type)) {
      alert("Only PDF  files are allowed");
      return;
    }

    const maxSize = 2 * 1024 * 1024;
    if (file.size > maxSize) {
      alert("File size must be less than 2MB");
      return;
    }

    setUploadedFile(file.name);
  };

  const handleAnalyze = async () => {
    if (!uploadedFile) {
      alert("Please upload a resume first");
      return;
    }

    if (!jobDescription.trim()) {
      alert("Please enter a job description");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      const fileInput = fileInputRef.current;

      if (fileInput?.files?.[0]) {
        formData.append("resume", fileInput.files[0]);
      }

      formData.append("jd", jobDescription);

      const response = await api.post("/resume/UploadResume", formData);
      setanalysisResult(response.data);
    } catch (error) {
      console.error("Analysis error:", error);
      alert("Failed to analyze resume. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const file = e.dataTransfer.files?.[0];
    if (file) handleFileUpload(file);
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files?.[0];
    if (file) handleFileUpload(file);
  };
  const handleReset = () => {
    setUploadedFile(null);
    setJobDescription("");
    setanalysisResult(null);
    setDragActive(false);
    setLoading(false);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };
  return (
    <>
      <main className="min-h-screen bg-white">
        {/* Header */}
        <header className="border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-r from-teal-400 to-teal-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">RA</span>
                </div>
                <span className="font-bold text-lg text-gray-900">
                  Resume <span className="text-teal-500">Analyzer</span>
                </span>
              </div>

              <div className="flex items-center gap-4">
                <button
                  className="px-4 py-2 bg-teal-500 text-white rounded hover:bg-teal-600"
                  onClick={handleReset}
                >
                  Reset
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Hero Section */}
        <div className="relative overflow-hidden">
          {/* Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-purple-50 to-pink-50" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="space-y-8">
                <div>
                  <span className="text-sm font-bold text-blue-600">
                    RESUME CHECKER
                  </span>
                  <h1 className="text-5xl font-bold mt-4">
                    Is your resume good enough?
                  </h1>
                  <p className="text-gray-600 mt-6">
                    AI-powered resume checker performing ATS, content,
                    formatting, and impact checks in seconds.
                  </p>
                </div>

                {/* Upload */}
                <div
                  onDragEnter={
                    !isAnalyzed ? () => setDragActive(true) : undefined
                  }
                  onDragOver={
                    !isAnalyzed ? (e) => e.preventDefault() : undefined
                  }
                  onDrop={!isAnalyzed ? handleDrop : undefined}
                  className={`border-2 border-dashed rounded-xl p-8 text-center ${
                    isAnalyzed
                      ? "border-gray-300 bg-gray-100 opacity-70 cursor-not-allowed"
                      : dragActive
                        ? "border-teal-500 bg-teal-50"
                        : "border-teal-200 bg-teal-50/30"
                  }`}
                >
                  <p className="mb-4">
                    Drop your resume here or choose a file
                    <br />
                    PDF only · Max 2MB
                  </p>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf"
                    onChange={handleFileInputChange}
                    disabled={isAnalyzed}
                    className="hidden"
                  />

                  <button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={loading || isAnalyzed}
                    className="px-6 py-2 bg-teal-500 text-white rounded flex items-center gap-2 mx-auto"
                  >
                    {loading ? (
                      <>
                        <Loader size={18} className="animate-spin" />
                        Uploading...
                      </>
                    ) : (
                      "Upload Your Resume"
                    )}
                    {}
                  </button>

                  {uploadedFile && (
                    <p className="text-sm text-teal-600 mt-3">
                      ✓ {uploadedFile} uploaded
                    </p>
                  )}

                  <div className="flex justify-center items-center gap-2 text-sm mt-4">
                    <Lock size={16} /> Privacy guaranteed
                  </div>
                </div>
                {isAnalyzed && (
                  <p className="mt-4 text-center text-sm font-medium text-teal-700 animate-bounce">
                    Resume analyzed successfully 👇
                    <br />
                    Scroll down to see results
                  </p>
                )}

                {uploadedFile && (
                  <>
                    <textarea
                      value={jobDescription}
                      onChange={(e) => setJobDescription(e.target.value)}
                      placeholder="Paste job description here..."
                      rows={5}
                      className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-teal-500"
                    />

                    <button
                      onClick={handleAnalyze}
                      disabled={loading || isAnalyzed}
                      className="w-full bg-teal-500 text-white py-3 rounded-lg flex justify-center items-center gap-2"
                    >
                      {loading ? (
                        <>
                          <Loader size={18} className="animate-spin" />
                          Analyzing...
                        </>
                      ) : (
                        "Analyze Resume"
                      )}
                    </button>
                  </>
                )}
              </div>

              {/* Right - Preview Card */}
              <div className="lg:pl-8">
                <div className="bg-white rounded-2xl shadow-2xl p-6 space-y-6">
                  {/* Header */}
                  <div className="flex items-center justify-between border-b pb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-gradient-to-r from-teal-400 to-teal-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-xs">RA</span>
                      </div>
                      <span className="text-sm font-semibold">
                        Resume <span className="text-teal-500">Analyzer</span>
                      </span>
                    </div>
                    <span className="text-xs text-gray-500">
                      0 issues found
                    </span>
                  </div>

                  {/* Resume Score */}
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600">Resume Score</p>
                    <div className="flex items-center gap-4">
                      <div className="relative w-20 h-20">
                        <svg
                          className="w-full h-full transform -rotate-90"
                          viewBox="0 0 100 100"
                        >
                          <circle
                            cx="50"
                            cy="50"
                            r="45"
                            fill="none"
                            stroke="#e5e7eb"
                            strokeWidth="8"
                          />
                          <circle
                            cx="50"
                            cy="50"
                            r="45"
                            fill="none"
                            stroke="#14b8a6"
                            strokeWidth="8"
                            strokeDasharray={`${282.7 * 0.92} ${282.7}`}
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="text-2xl font-bold text-gray-900">
                            92
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">
                          92/100
                        </p>
                        <p className="text-xs text-gray-500">Excellent</p>
                      </div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="space-y-3 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-3 h-3 bg-indigo-600 rounded-full" />
                      <span className="text-sm font-semibold text-indigo-600">
                        CONTENT
                      </span>
                    </div>

                    {[
                      { label: "ATS PARSE RATE", score: "98%" },
                      { label: "Qualifying Impact", score: "92%" },
                      { label: "Repetition", score: "85%" },
                      { label: "Spelling & Grammar", score: "100%" },
                    ].map((item, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-gray-700 font-medium">
                            {item.label}
                          </span>
                          <span className="text-gray-500">{item.score}</span>
                        </div>
                        <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-teal-400 to-teal-500"
                            style={{ width: item.score }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Other Sections */}
                  {[
                    {
                      label: "FORMAT & BEAUTY",
                      color: "from-pink-400 to-pink-500",
                    },
                    { label: "STYLE", color: "from-orange-400 to-orange-500" },
                    { label: "SECTIONS", color: "from-red-400 to-red-500" },
                    { label: "SKILLS", color: "from-yellow-400 to-yellow-500" },
                  ].map((section, i) => (
                    <div
                      key={i}
                      className="h-2 bg-gray-200 rounded-full overflow-hidden"
                    >
                      <div
                        className={`h-full bg-gradient-to-r ${section.color}`}
                        style={{ width: "45%" }}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      {uploadedFile && analysisResult && <Result data={analysisResult} />}

      <Footer />
    </>
  );
}
