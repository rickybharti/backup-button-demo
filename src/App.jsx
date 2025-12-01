import React, { useState } from "react";
import BackupButton from "./components/BackupButton";

export default function App() {
  // Start with 'connect_idle' as the initial state
  const [status, setStatus] = useState("connect_idle");

  const states = [
    "connect_idle", "connect_loading", "connect_failed",
    "approve_idle", "approve_loading", "approve_failed",
    "sign_idle", "sign_loading", "sign_failed"
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 font-sans gap-20">
      <BackupButton status={status} onStatusChange={setStatus} />

      {/* Control Buttons */}
      <div className="flex flex-col gap-4 items-center">
        <div className="text-sm text-gray-500 font-medium uppercase tracking-wider">Debug Controls</div>
        <div className="grid grid-cols-3 gap-3">
          {states.map((s) => (
            <button
              key={s}
              onClick={() => setStatus(s)}
              className={`px-4 py-2 rounded-lg text-xs font-medium transition-all border outline-none
                ${status === s
                  ? "bg-gray-900 text-white border-gray-900 shadow-md"
                  : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50 active:scale-[0.97]"
                }
              `}
            >
              {s.replace(/_/g, " ")}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
