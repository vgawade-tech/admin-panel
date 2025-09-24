import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ReactCountryFlag from "react-country-flag"; 
import countryList from "../../schemas/countrylist.json";

export default function VacCountry() {
  const [search, setSearch] = useState("");
  const [selectedCountries, setSelectedCountries] = useState([]);
  const navigate = useNavigate();

  // Filter countries
  const filteredCountries = countryList.countries.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.code.toLowerCase().includes(search.toLowerCase())
  );

  const toggleCountry = (code) => {
    setSelectedCountries((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  return (
    <section className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow h-[90vh] flex flex-col">
      {/* Top Bar (sticky) */}
      <div className="flex items-center justify-between gap-2 mb-4 sticky top-0 bg-white z-10 p-2 shadow-sm">
        <button
          onClick={() => navigate(-1)}
          className="bg-gray-400 text-white px-4 py-2 rounded-md hover:bg-gray-600"
        >
          Back
        </button>

        <input
          type="text"
          placeholder="Search country..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border rounded-md px-3 py-2"
        />

        <button
          onClick={() => console.log("Selected Countries:", selectedCountries)}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Save
        </button>
      </div>

      {/* VAC Info */}
      <div className="mb-4">
        <h2 className="text-xl font-bold">{countryList.vacName}</h2>
        {countryList.vfsGlobal && (
          <p className="text-gray-600">{countryList.vfsGlobal}</p>
        )}
      </div>

      {/* Scrollable Country List */}
      <div className="flex-1 border rounded-md p-3 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-100">
        <div className="space-y-2">
          {filteredCountries.length > 0 ? (
            filteredCountries.map((country) => (
              <label
                key={country.code}
                className="flex items-center gap-3 p-2 border-b last:border-0"
              >
                <input
                  type="checkbox"
                  checked={selectedCountries.includes(country.code)}
                  onChange={() => toggleCountry(country.code)}
                  className="h-4 w-4"
                />
                <span className="flex items-center gap-2">
                  <ReactCountryFlag
                    countryCode={country.code}
                    svg
                    style={{
                      width: "1.5em",
                      height: "1.5em",
                      borderRadius: "2px",
                    }}
                    title={country.name}
                  />
                  <span className="font-mono text-gray-600">{country.code}</span>
                  <span className="font-medium">{country.name}</span>
                </span>
              </label>
            ))
          ) : (
            <p className="text-gray-500">No countries found</p>
          )}
        </div>
      </div>
    </section>
  );
}
