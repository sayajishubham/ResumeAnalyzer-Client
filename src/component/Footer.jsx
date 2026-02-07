import React from "react";

export default function Footer() {
  return (
    <div className="h-[300px] w-full content-center">
      <div className="h-[60%] w-4/5 mx-auto bg-teal-400 rounded-sm flex items-center gap-2 justify-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-r from-teal-400 to-teal-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">RA</span>
          </div>
          <span className="font-bold text-lg text-gray-900">
            Resume <span className="text-teal-500">Analyzer</span>
          </span>
        </div>
        <p>&copy; 2025 by Sayaji Shubham</p>
      </div>
    </div>
  );
}
