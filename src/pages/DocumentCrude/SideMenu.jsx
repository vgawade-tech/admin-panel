import { Link, useLocation } from "react-router-dom";
import { FileText, Folder } from "lucide-react";

export default function Sidebar() {
  const location = useLocation();

  const menuItems = [
    { label: "Category", path: "/categories", icon: Folder },
    { label: "Document Management", path: "/documents", icon: FileText },
  ];

  return (
    <aside className="w-56 bg-gray-100 border-r min-h-screen p-4 ml-30">
      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname.startsWith(item.path);

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-2 px-3 py-2 rounded-md text-gray-700 hover:bg-gray-200 
                ${isActive ? "bg-blue-100 text-blue-700 font-medium" : ""}`}
            >
              <Icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
