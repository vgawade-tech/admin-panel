import { useMemo, useState } from "react";
import Select from "react-select";
import countryList from "react-select-country-list";
import Flag from "react-world-flags";
import { useNavigate } from "react-router-dom";

export default function TenantConfig() {
  const navigate = useNavigate();

  const [country, setCountry] = useState({ value: "IN", label: "India" });
  const [serviceCountries, setServiceCountries] = useState([]);
  const [authMethods, setAuthMethods] = useState([]);
  const [authConfig, setAuthConfig] = useState({});
  const [themeMode, setThemeMode] = useState("light");

  // Tenant details
  const [tenantDetails, setTenantDetails] = useState({
    tenantName: "",
    tenantId: "",
    legalName: "",
    address: "",
    accountOwner: "",
    accountManager: "",
    themeId: "",
  });

  // Token expiry
  const [tokenExpiry, setTokenExpiry] = useState({
    session: { value: 8, unit: "Hours" },
    refresh: { value: 30, unit: "Days" },
    temporary: { value: 2, unit: "Hours" },
  });

  // Input changes
  const handleDetailChange = (field, value) => {
    setTenantDetails((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Token change
  const handleTokenChange = (type, field, value) => {
    setTokenExpiry((prev) => ({
      ...prev,
      [type]: { ...prev[type], [field]: value },
    }));
  };

  const handleCountryChange = (selected) => {
    setCountry(selected);
  };

  const options = useMemo(() => countryList().getData(), []);

  const toggleAuth = (method) => {
    setAuthMethods((prev) =>
      prev.includes(method)
        ? prev.filter((m) => m !== method)
        : [...prev, method]
    );
  };

  const handleConfigChange = (method, field, value) => {
    setAuthConfig((prev) => ({
      ...prev,
      [method]: { ...prev[method], [field]: value },
    }));
  };

  // Submit function
  const handleSubmit = async () => {
    const requestData = {
      tenantDetails,
      country,
      serviceCountries,
      themeMode,
      authMethods,
      authConfig,
      tokenExpiry,
    };

    // ✅ Print in browser console
    console.log("Tenant Config Request:", requestData);

  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow rounded-xl">
      <h2 className="text-xl font-bold mb-4">Tenant Configuration</h2>

      {/* Country Dropdown */}
      <label className="block mb-2 font-medium">Select Country</label>
      <Select
        className="mb-4"
        options={options}
        value={country}
        onChange={handleCountryChange}
        placeholder="Select a country"
        formatOptionLabel={(option) => (
          <div className="flex items-center gap-2">
            <Flag code={option.value} style={{ width: 20, height: 15 }} />
            <span>{option.label}</span>
          </div>
        )}
      />

      {/* Service Countries */}
      <label className="block mb-2 font-medium">Service Countries</label>
      <Select
        isMulti
        className="mb-4"
        options={options}
        value={serviceCountries}
        onChange={setServiceCountries}
        placeholder="Select service countries"
        formatOptionLabel={(option) => (
          <div className="flex items-center gap-2">
            <Flag code={option.value} style={{ width: 20, height: 15 }} />
            <span>{option.label}</span>
          </div>
        )}
      />

      {/* Tenant Info */}
      {[
        { field: "tenantName", label: "Tenant Name" },
        { field: "tenantId", label: "Tenant ID" },
        { field: "legalName", label: "Legal Name" },
        { field: "address", label: "Address" },
        { field: "accountOwner", label: "Account Owner" },
        { field: "accountManager", label: "Account Manager" },
        { field: "themeId", label: "Theme ID" },
      ].map(({ field, label }) => (
        <div key={field}>
          <label className="font-medium">{label}</label>
          <input
            type="text"
            placeholder={`Enter ${label}`}
            className="w-full mb-4 p-2 border rounded"
            value={tenantDetails[field]}
            onChange={(e) => handleDetailChange(field, e.target.value)}
          />
        </div>
      ))}

      {/* Default Theme Mode */}
      <label className="block mb-2 font-medium">Default Mode</label>
      <select
        className="w-full mb-4 p-2 border rounded"
        value={themeMode}
        onChange={(e) => setThemeMode(e.target.value)}
      >
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>

      {/* Authentication Methods */}
      <label className="block mb-2 font-medium">Authentication Methods</label>
      <div className="flex flex-col gap-2 mb-4">
        {["Microsoft", "Google", "Internal"].map((method) => (
          <label key={method} className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={authMethods.includes(method)}
              onChange={() => toggleAuth(method)}
            />
            {method}
          </label>
        ))}
      </div>

      {/* Dynamic IdP Provider Config */}
      {authMethods.map((method) => (
        <div key={method} className="p-4 mb-4 border rounded-md">
          <h3 className="font-semibold mb-2">{method} Config</h3>
          {method !== "Internal" ? (
            <>
              <input
                type="text"
                placeholder="Client ID"
                className="w-full mb-2 p-2 border rounded"
                onChange={(e) =>
                  handleConfigChange(method, "clientId", e.target.value)
                }
              />
              <input
                type="text"
                placeholder="Tenant ID"
                className="w-full mb-2 p-2 border rounded"
                onChange={(e) =>
                  handleConfigChange(method, "tenantId", e.target.value)
                }
              />
              <input
                type="text"
                placeholder="Secret"
                className="w-full mb-2 p-2 border rounded"
                onChange={(e) =>
                  handleConfigChange(method, "secret", e.target.value)
                }
              />
            </>
          ) : (
            <>
              <input
                type="text"
                placeholder="Internal Username"
                className="w-full mb-2 p-2 border rounded"
                onChange={(e) =>
                  handleConfigChange(method, "username", e.target.value)
                }
              />
              <input
                type="password"
                placeholder="Internal Password"
                className="w-full mb-2 p-2 border rounded"
                onChange={(e) =>
                  handleConfigChange(method, "password", e.target.value)
                }
              />
            </>
          )}

          {/* Token Expiry */}
          <h3 className="font-semibold mb-2 pt-4">Token Expiry</h3>
          {["session", "refresh", "temporary"].map((type) => (
            <div key={type} className="flex items-center gap-2 mb-3">
              <label className="w-32 capitalize">{type} Token:</label>
              <input
                type="number"
                className="w-24 p-2 border rounded"
                value={tokenExpiry[type].value}
                onChange={(e) =>
                  handleTokenChange(type, "value", parseInt(e.target.value))
                }
              />
              <select
                className="p-2 border rounded"
                value={tokenExpiry[type].unit}
                onChange={(e) =>
                  handleTokenChange(type, "unit", e.target.value)
                }
              >
                <option value="Hours">Hours</option>
                <option value="Days">Days</option>
              </select>
            </div>
          ))}
        </div>
      ))}

      {/* Save Button */}
      <button
        className="w-full bg-blue-600 text-white py-2 rounded-md mb-4"
        onClick={handleSubmit}
      >
        Save Configuration
      </button>

    </div>
  );
}
