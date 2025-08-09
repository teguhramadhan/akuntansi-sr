import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { useState } from "react";

export default function AdminLayout() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="flex h-screen">
      <Sidebar isOpen={isOpen} />
      <div className="flex-1 flex flex-col">
        <Navbar onToggleSidebar={() => setIsOpen(!isOpen)} />
        <main className="flex-1 p-6 bg-gray-100 overflow-auto">
          <Outlet /> {/* Ini tempat render page child */}
        </main>
      </div>
    </div>
  );
}
