// src/layouts/AdminLayout.jsx
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1 ">
        <Navbar />
        <main className="flex-1 p-6 bg-gray-100"><Outlet /></main>
        <Footer />
      </div>
    </div>
  );
}
