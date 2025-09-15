import { useState } from "react";

export default function ClientConfig() {
  const [activeTab, setActiveTab] = useState("setup");
  const [clientData, setClientData] = useState({
    name: "TCS Pvt Ltd",
    logo: "",
    primaryColor: "#2563eb",
    allowEmailPassword: true,
    allowGoogleSSO: true,
    requireMFA: false,
    defaultRole: "Viewer",
    users: [
      { id: 1, name: "Vishal", role: "Admin" },
      { id: 2, name: "Sonu", role: "Manager" },
    ],
  });

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar Tabs */}
      <div className="w-1/4 bg-white shadow-md">
        <h2 className="text-lg font-bold p-4 border-b">Client Config</h2>
        <ul>
          {["setup", "auth", "users", "defaultRole"].map((tab) => (
            <li
              key={tab}
              className={`p-4 cursor-pointer ${
                activeTab === tab ? "bg-blue-100 font-semibold" : ""
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab === "setup" && "Client Setup"}
              {tab === "auth" && "Auth Methods"}
              {tab === "users" && "Client Users"}
              {tab === "defaultRole" && "Default Role"}
            </li>
          ))}
        </ul>
      </div>

      {/* Main Content */}
      <div className="w-2/4 p-6 overflow-y-auto">
        {activeTab === "setup" && (
          <div>
            <h3 className="text-xl font-bold mb-4">Client Setup</h3>
            <label className="block mb-2">Client Name</label>
            <input
              type="text"
              value={clientData.name}
              onChange={(e) =>
                setClientData({ ...clientData, name: e.target.value })
              }
              className="w-full p-2 border rounded mb-4"
            />
            <label className="block mb-2">Primary Color</label>
            <input
              type="color"
              value={clientData.primaryColor}
              onChange={(e) =>
                setClientData({ ...clientData, primaryColor: e.target.value })
              }
              className="mb-4"
            />
          </div>
        )}

        {activeTab === "auth" && (
          <div>
            <h3 className="text-xl font-bold mb-4">Authentication Methods</h3>
            <label className="block">
              <input
                type="checkbox"
                checked={clientData.allowEmailPassword}
                onChange={(e) =>
                  setClientData({
                    ...clientData,
                    allowEmailPassword: e.target.checked,
                  })
                }
              />{" "}
              Allow Email/Password
            </label>
            <label className="block">
              <input
                type="checkbox"
                checked={clientData.allowGoogleSSO}
                onChange={(e) =>
                  setClientData({
                    ...clientData,
                    allowGoogleSSO: e.target.checked,
                  })
                }
              />{" "}
              Allow Google SSO
            </label>
            <label className="block">
              <input
                type="checkbox"
                checked={clientData.requireMFA}
                onChange={(e) =>
                  setClientData({
                    ...clientData,
                    requireMFA: e.target.checked,
                  })
                }
              />{" "}
              Require MFA
            </label>
          </div>
        )}

        {activeTab === "users" && (
          <div>
            <h3 className="text-xl font-bold mb-4">Client Users</h3>
            <ul className="mb-4">
              {clientData.users.map((u) => (
                <li key={u.id} className="flex justify-between border p-2 mb-2">
                  <span>
                    {u.name} ({u.role})
                  </span>
                  <button className="text-red-500">Remove</button>
                </li>
              ))}
            </ul>
            <button className="bg-blue-600 text-white px-4 py-2 rounded">
              + Add User
            </button>
          </div>
        )}

        {activeTab === "defaultRole" && (
          <div>
            <h3 className="text-xl font-bold mb-4">Default Role</h3>
            <select
              value={clientData.defaultRole}
              onChange={(e) =>
                setClientData({ ...clientData, defaultRole: e.target.value })
              }
              className="w-full p-2 border rounded"
            >
              <option value="Admin">Admin</option>
              <option value="Manager">Manager</option>
              <option value="Viewer">Viewer</option>
            </select>
          </div>
        )}
      </div>

      {/* Preview Panel */}
      <div className="w-1/4 p-6 bg-white shadow-md">
        <h3 className="text-xl font-bold mb-4">Preview</h3>
        <div
          className="p-4 rounded shadow"
          style={{ borderLeft: `8px solid ${clientData.primaryColor}` }}
        >
          <h4 className="text-lg font-semibold" style={{ color: clientData.primaryColor }}>
            {clientData.name}
          </h4>
          <p className="text-gray-600 text-sm">Default Role: {clientData.defaultRole}</p>
          <p className="text-gray-600 text-sm">
            Auth: {clientData.allowEmailPassword ? "Email/Password " : ""}
            {clientData.allowGoogleSSO ? "Google " : ""}
            {clientData.requireMFA ? "MFA " : ""}
          </p>
        </div>
      </div>
    </div>
  );
}

