import React from "react";
import SideMenu from "../pages/DocumentCrude/SideMenu";

export default function ManageDocument() {
  return (
    <div className="min-h-screen bg-gray-100 flex">
      <SideMenu />

      {/* Main content area */}
      <div className="p-6 flex flex-col">
        <div className="text-2xl font-bold uppercase mb-2">
          System Configuration Portal
        </div>
        <div className="text-base">
          Welcome! You can manage your system here.
        </div>
      </div>
    </div>
  );
}
