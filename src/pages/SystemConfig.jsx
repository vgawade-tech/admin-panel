import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Pencil, Trash2, Plus } from "lucide-react";
import SideMenu from "../pages/DocumentCrude/SideMenu";

const SystemConfig = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const documents = [
    { code: "DOC001", name: "Passport", category: "Identity", status: "Active" },
    { code: "DOC002", name: "Pan Card", category: "Financial", status: "Inactive" },
    { code: "DOC003", name: "Aadhar Card", category: "Identity", status: "Active" },
  ];

  const filteredDocs = documents.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.code.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "all" ||
      doc.category === filter ||
      doc.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="flex min-h-screen ml-10">
      {/* Sidebar */}
      <SideMenu />

      {/* Main Content */}
      <div className="flex-1 p-6 space-y-6">
        {/* Page Title */}
        <div className="text-3xl font-bold">Document Management</div>

        {/* Search + Filter + Add Button */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex gap-3 w-full md:w-2/3">
            <input
              type="text"
              placeholder="Search by code or name..."
              className="flex-1 border rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              className="border rounded-md px-3 py-2"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="all">All</option>
              <option value="Identity">Identity</option>
              <option value="Financial">Financial</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <Link
            to="/document/AddDocument"
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            <Plus size={18} /> Add Document
          </Link>
        </div>

        {/* Document Table */}
        <div className="bg-white shadow-md rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-100 text-left">
                  <th className="p-3">Code</th>
                  <th className="p-3">Name</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredDocs.map((doc, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="p-3">{doc.code}</td>
                    <td className="p-3">{doc.name}</td>
                    <td className="p-3">{doc.category}</td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          doc.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {doc.status}
                      </span>
                    </td>
                    <td className="p-3 flex gap-3">
                      <button className="text-blue-600 hover:text-blue-800">
                        <Pencil size={18} />
                      </button>
                      <button className="text-red-600 hover:text-red-800">
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}

                {filteredDocs.length === 0 && (
                  <tr>
                    <td colSpan={5} className="text-center p-4 text-gray-500">
                      No documents found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemConfig;
