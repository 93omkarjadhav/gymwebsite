// src/pages/Dashboard.jsx
// import Sidebar from "../components/SideBar";

// export default function Dashboard() {
//   return (
//     <div className="flex justify-center bg-gray-100 min-h-screen items-center">
//       <Sidebar />
//     </div>
//   );
// }

// src/pages/Dashboard.jsx
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Sidebar from "../components/SideBar";

export default function Dashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 relative">
      {/* Hamburger Icon */}
      <button
        onClick={() => setIsSidebarOpen(true)}
        className="absolute top-4 left-4 z-50 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition"
      >
        <Menu size={24} className="text-gray-700" />
      </button>

      {/* Sidebar Overlay (appears when sidebar open) */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-40"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar Component */}
      <div
        className={`fixed top-0 left-0 h-full z-50 bg-white shadow-2xl transform transition-transform duration-300 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 md:relative md:w-64`}
      >
        {/* Close Button (Visible only on mobile) */}
        <div className="flex justify-end md:hidden p-4">
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition"
          >
            <X size={22} className="text-gray-700" />
          </button>
        </div>
        <Sidebar />
      </div>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center justify-center text-center p-10">
        <h1 className="text-4xl font-semibold text-gray-800 mb-4">
          Welcome to Your Dashboard ⚡
        </h1>
        <p className="text-gray-600 max-w-xl">
          Manage your profile, settings, and activities from here. Click the
          hamburger icon to toggle your sidebar menu.
        </p>
      </main>
    </div>
  );
}