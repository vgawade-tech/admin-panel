// src/pages/RoleManager.jsx
import { useMemo, useState } from "react";
import { Pencil, Trash2, Ban, CheckCircle, Search } from "lucide-react";
import Modal from "../components/Modal";

const initialRoles = [
  { id: 1, name: "Admin", permissions: ["All"], status: "Active" },
  { id: 2, name: "Manager", permissions: ["Users", "Reports"], status: "Active" },
  { id: 3, name: "Viewer", permissions: ["Read-only"], status: "Disabled" },
];

export default function RoleManager() {
  const [roles, setRoles] = useState(initialRoles);
  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({ name: "", permissions: [], status: "Active", permissionSearch: "" });
  const [search, setSearch] = useState("");

  const availablePermissions = ["All", "Reports", "ReadOnly", "Settings", "Billing", "Audit","devlopment"];

  const openCreate = () => {
    setEditingId(null);
    setForm({ name: "", permissions: [], status: "Active", permissionSearch: "" });
    setIsOpen(true);
  };

  const openEdit = (id) => {
    const r = roles.find((x) => x.id === id);
    if (!r) return;
    setEditingId(id);
    setForm({ name: r.name, permissions: r.permissions, status: r.status, permissionSearch: "" });
    setIsOpen(true);
  };

  const handleDelete = (id) => {
    setRoles((prev) => prev.filter((r) => r.id !== id));
  };

  const handleDisable = (id) => {
    setRoles((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, status: r.status === "Active" ? "Disabled" : "Active" } : r
      )
    );
  };

  const handleSave = () => {
    const { name, permissions, status } = form;
    if (!name) return setIsOpen(false);

    if (editingId == null) {
      const nextId = roles.length ? Math.max(...roles.map((r) => r.id)) + 1 : 1;
      setRoles((prev) => [...prev, { id: nextId, name, permissions, status }]);
    } else {
      setRoles((prev) =>
        prev.map((r) =>
          r.id === editingId ? { ...r, name, permissions, status } : r
        )
      );
    }
    setIsOpen(false);
  };

  const rows = useMemo(() => roles, [roles]);
  const filteredRows = useMemo(() => {
    if (!search.trim()) return rows;
    const q = search.toLowerCase();
    return rows.filter(
      (r) =>
        (r.name || "").toLowerCase().includes(q) ||
        (r.permissions.join(", ") || "").toLowerCase().includes(q)
    );
  }, [rows, search]);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold mx-30">Role Manager</h2>
        <div className="flex items-center gap-2">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search roles..."
            className="border rounded px-3 py-2 w-56"
          />
          <button
            onClick={openCreate}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow"
          >
            + Create Role
          </button>
        </div>
      </div>
      <div className="bg-white shadow rounded-lg overflow-hidden ">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Role
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Permissions
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredRows.map((role) => (
              <tr key={role.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 whitespace-nowrap">{role.name}</td>
                <td className="px-4 py-3 whitespace-nowrap text-gray-700">
                  {role.permissions.join(", ")}
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <span
                    className={
                      role.status === "Active"
                        ? "inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800"
                        : "inline-flex items-center rounded-full bg-gray-200 px-2.5 py-0.5 text-xs font-medium text-gray-700"
                    }
                  >
                    {role.status}
                  </span>
                </td>
                <td className="px-4 py-3 whitespace-nowrap space-x-3">
                  <button
                    onClick={() => openEdit(role.id)}
                    className="inline-flex items-center gap-1 text-blue-600 hover:text-blue-800"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(role.id)}
                    className="inline-flex items-center gap-1 text-red-600 hover:text-red-800"
                  >
                    <Trash2 size={16} />
                  </button>
                  <button
                    onClick={() => handleDisable(role.id)}
                    className="inline-flex items-center gap-1 text-yellow-600"
                    aria-label={role.status === "Active" ? "Disable" : "Enable"}
                  >
                    {role.status === "Active" ? (
                      <Ban size={16} />
                    ) : (
                      <CheckCircle size={16} />
                    )}
                    <span>{role.status === "Active" ? "Disable" : "Enable"}</span>
                  </button>
                </td>
              </tr>
            ))}
            {filteredRows.length === 0 && (
              <tr>
                <td
                  className="px-4 py-6 text-center text-gray-500"
                  colSpan={4}
                >
                  No roles found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal
        open={isOpen}
        onClose={() => setIsOpen(false)}
        title={editingId == null ? "Create Role" : "Edit Role"}
        onSave={handleSave}
        saveLabel={editingId == null ? "Create" : "Save"}
      >
        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Role
            </label>
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border rounded px-3 py-2"
              placeholder="Enter role name"
            />
          </div>

          {/* 🔥 Updated: Multi-select search instead of checkboxes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Permissions
            </label>

            {/* Selected tags */}
            <div className="flex flex-wrap gap-2 border rounded px-2 py-2 min-h-[40px]">
              {form.permissions.map((perm) => (
                <span
                  key={perm}
                  className="flex items-center gap-1 bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-sm"
                >
                  {perm}
                  <button
                    type="button"
                    className="text-red-500"
                    onClick={() =>
                      setForm({
                        ...form,
                        permissions: form.permissions.filter((p) => p !== perm),
                      })
                    }
                  >
                    ✕
                  </button>
                </span>
              ))}
              <input
                type="text"
                value={form.permissionSearch}
                onChange={(e) => setForm({ ...form, permissionSearch: e.target.value })}
                placeholder="Type to search..."
                className="flex-1 outline-none p-1"
              />
            </div>

            {/* Dropdown suggestions */}
            {form.permissionSearch && (
              <div className="border mt-1 rounded shadow bg-white max-h-40 overflow-y-auto">
                {availablePermissions
                  .filter(
                    (p) =>
                      p.toLowerCase().includes(form.permissionSearch.toLowerCase()) &&
                      !form.permissions.includes(p)
                  )
                  .map((p) => (
                    <div
                      key={p}
                      className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                      onClick={() =>
                        setForm({
                          ...form,
                          permissions: [...form.permissions, p],
                          permissionSearch: "",
                        })
                      }
                    >
                      {p}
                    </div>
                  ))}
                {availablePermissions.filter(
                  (p) =>
                    p.toLowerCase().includes(form.permissionSearch.toLowerCase()) &&
                    !form.permissions.includes(p)
                ).length === 0 && (
                  <div className="px-3 py-2 text-gray-500">No results</div>
                )}
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="w-full border rounded px-3 py-2"
            >
              <option value="Active">Active</option>
              <option value="Disabled">Disabled</option>
            </select>
          </div>
        </div>
      </Modal>
    </div>
  );
}
