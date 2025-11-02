// src/components/Sidebar.jsx
import { FiMessageCircle, FiHelpCircle, FiSettings, FiGift, FiLogOut, FiHeart } from "react-icons/fi";
import SidebarItem from "./SideBarItem";
import UserInfoCard from "./Usercardinfo";
import { useNavigate } from "react-router-dom";



export default function Sidebar() {
    const navigate = useNavigate();
  return (
    <div style={{width:"100%"}} className="w-[360px] min-h-screen bg-white flex flex-col justify-between shadow-lg">
      {/* Top User Section */}
      <UserInfoCard name="Dekomori Sanae" />

      {/* Menu Items */}
      <div className="flex flex-col p-5 gap-1">
        <SidebarItem icon={<FiMessageCircle />} label="Chat with Fitfare AI" />
        <SidebarItem icon={<FiHelpCircle />} label="Get Help" />
        <SidebarItem
          icon={<FiSettings />}
          label="Settings"
          onClick={() => navigate("/settings")}
        />
        <SidebarItem icon={<FiGift />} label="Earn Rewards" />

        <hr className="my-3" />
        <SidebarItem icon={<FiLogOut />} label="Sign Out" danger />
      </div>

      {/* Footer */}
      <div className="p-5 text-center border-t">
        <button className="text-blue-600 text-sm flex items-center justify-center gap-2 mb-2">
          <FiHeart /> Love the app? Rate us
        </button>
        <p className="text-xs text-gray-400">v1.2.224 bugfix6</p>
      </div>
    </div>
  );
}
