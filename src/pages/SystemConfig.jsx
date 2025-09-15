// src/pages/SystemConfig.jsx
import { useState } from "react";

// import your sub-components
import EmbassyVac from "./system/EmbassyVac";
import ProfilePage from "./system/ProfilePage";
import ServicingCountry from "./system/ServicingCountry";

export default function SystemConfig() {
  const [activeComponent, setActiveComponent] = useState(null);

  const menuItems = [
    { name: "Embassy / VAC", key: "embassy" },
    { name: "Profile", key: "profile" },
    { name: "Servicing Country", key: "country" },
  ];

  const renderComponent = () => {
    switch (activeComponent) {
      case "embassy":
        return <EmbassyVac />;
      case "profile":
        return <ProfilePage />;
      case "country":
        return <ServicingCountry />;
      default:
        return (
          <div className="p-6 text-gray-500">
            Please select an option from the left menu 👈
          </div>
        );
    }
  };

  return (
    <div className="p-6 ml-20">
      <h1 className="text-2xl font-semibold mb-6">System Config</h1>

      <div className="flex">
        {/* Left Menu */}
        <div className="w-64 flex-shrink-0 border-r pr-4">
          {menuItems.map((item, idx) => (
            <button
              key={idx}
              onClick={() => setActiveComponent(item.key)}
              className={`w-full text-left p-3 mb-2 rounded-lg transition
                ${activeComponent === item.key ? "bg-gray-300" : "bg-gray-100 hover:bg-gray-200"}
              `}
            >
              {item.name}
            </button>
          ))}
        </div>

        {/* Right Content */}
        <div className="flex-1 pl-6">
          {renderComponent()}
        </div>
      </div>
    </div>
  );
}
