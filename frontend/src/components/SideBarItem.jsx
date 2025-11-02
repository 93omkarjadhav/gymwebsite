// src/components/SidebarItem.jsx
import { FiChevronRight } from "react-icons/fi";

export default function SidebarItem({ icon, label, onClick, danger }) {
  return (
    <div
      onClick={onClick}
      className={`flex items-center justify-between py-3 px-4 cursor-pointer rounded-lg ${
        danger ? "text-red-500 hover:bg-red-50" : "text-gray-700 hover:bg-gray-100"
      }`}
    >
      <div className="flex items-center gap-3">
        {icon}
        <span className="font-medium">{label}</span>
      </div>
      {!danger && <FiChevronRight className="text-gray-400" />}
    </div>
  );
}
