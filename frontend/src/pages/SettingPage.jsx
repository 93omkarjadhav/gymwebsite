// // src/pages/SettingsPage.jsx
// import { FiUser, FiCreditCard, FiCpu, FiBell, FiMail, FiVolume2, FiLock, FiShare2, FiKey, FiHelpCircle, FiMessageCircle, FiStar, FiGift, FiLogOut, FiTrash2, FiShield } from "react-icons/fi";
// import { useNavigate } from "react-router-dom";
// import Section from "../components/Section";
// import frameMain from "../assets/Frame.jpg";
// import avatar from "../assets/Avatar.jpg";
// export default function SettingsPage() {
//   const navigate = useNavigate();
//   return (
//     <div style={{ width: "100%" }} className="bg-gray-50 min-h-screen px-4 pb-10">
//       {/* Header */}
//       <div className="relative flex flex-col items-center bg-white rounded-2xl shadow-md overflow-hidden  mx-auto mt-12">
//         {/* Banner Section */}
//         <div className="w-full mx-auto rounded-2xl overflow-hidden shadow-md bg-white">
//           {/* Cover Image */}
//           <div className="relative">
//             <img
//               src={frameMain}// replace with your actual image
//               alt="cover" 
//               className="w-full h-48 object-contain bg-gray-100" // 👈 use object-contain for full image
//             />

//             {/* Profile Image */}
//             <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2">
//               <img
//                 src={avatar} // replace with your actual image
//                 alt="profile"
//                 className="w-20 h-20 rounded-full border-4 border-white shadow-lg"
//               />
//             </div>
//           </div>

//           {/* Content */}
//           <div className="mt-12 text-center p-4">
//             <span className="text-sm border border-blue-400 px-3 py-1 rounded-full text-blue-600">
//               fttfare plus
//             </span>
//             <p className="text-gray-500 mt-2">Member since Dec 2026</p>
//             <h2 className="font-semibold text-lg mt-1">Dekomori Sanae</h2>
//           </div>
//         </div>


//         {/* Info Section */}
        
//       </div>



//       {/* Invite Section */}
//       <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
//         <p className="text-gray-700 font-medium mb-1">Invite Friend To Get Healthier & Get Coupons!</p>
//         <button className="text-blue-600 text-sm font-semibold">Invite Friend →</button>
//       </div>

//       {/* Streak Section */}
//       <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
//         <div className="flex justify-between">
//           <h3 className="font-semibold text-gray-800">Total Streak</h3>
//           <button onClick={() => navigate("/settings/streak")}>See All</button>
//         </div>
//         <p className="text-2xl font-bold mt-2">24 days</p>
//         <p className="text-pink-500 mt-1">🔥 You’re on fire! Keep using the app to get benefits!</p>
//       </div>

//       {/* General Settings */}
//       <Section title="General Settings" items={[
//         { icon: <FiUser />, label: "Profile Settings", onClick: () => navigate("/profile-settings") },
//         { icon: <FiCreditCard />, label: "Subscription & Billing" },
//       ]} />

//       {/* Notifications */}
//       <Section title="Notifications" items={[
//         { icon: <FiBell />, label: "Health Reminder" },
//         { icon: <FiCpu />, label: "Insight Update", onClick: () => navigate("/notification-settings") },
//         { icon: <FiMail />, label: "Email Notification" },
//         { icon: <FiVolume2 />, label: "Sound Notification" },
//       ]} />

//       {/* Security */}
//       <Section
//         title="Security & Privacy"
//         items={[
//           { icon: <FiLock />, label: "Change Password", onClick: () => navigate("/change-password") },
//           { icon: <FiShare2 />, label: "Data Sharing", },
//           { icon: <FiKey />, label: "Change Passcode", onClick: () => navigate("/passcode-protection") },
//           // ✅ New General Security option
//           { icon: <FiShield />, label: "General Security", onClick: () => navigate("/security-settings") },
//         ]}
//       />

//       {/* Help */}
//       <Section title="Help & Support" items={[
//         { icon: <FiHelpCircle />, label: "FAQs" },
//         { icon: <FiMessageCircle />, label: "Live Chat" },
//         { icon: <FiStar />, label: "Feature Request" },
//         { icon: <FiGift />, label: "What’s New" },
//       ]} />
//       {/* feedback */}
//       <Section title="Feedback" items={[
//         { icon: <FiMessageCircle />, label: "Send Feedback" , onClick:()=>navigate("/feedback") },
//       ]} />

//       {/* Danger Zone */}
//       <Section title="Danger Zone" items={[
//         { icon: <FiTrash2 />, label: "Delete Account", danger: true },
//       ]} />

//       {/* Footer */}
//       <div className="text-center mt-6">
//         <button className="text-blue-600 font-medium mb-3 flex items-center justify-center mx-auto gap-2">
//           <FiLogOut /> Sign Out
//         </button>
//         <p className="text-gray-400 text-xs">
//           fitfare v2.6.2_bugfix8 © 2028
//         </p>
//       </div>
//     </div>
//   );
// }

// src/pages/SettingsPage.jsx

// --- ADD THESE IMPORTS ---
// import { deleteAccount, getHelpArticles } from "../api/api";
// import { 
//   // ... (keep all your other Fi... imports)
//   FiTrash2, FiShield 
// } from "react-icons/fi";

// export default function SettingsPage() {
//   const navigate = useNavigate();
//   // ... (keep your existing useState and useEffect for streak)
//   const [streakData, setStreakData] = useState(null);
//   const [loadingStreak, setLoadingStreak] = useState(true);

//   useEffect(() => {
//     // ... (your existing streak fetch logic)
//   }, []);
  
//   // --- ADD THIS NEW FUNCTION ---
//   const handleDeleteAccount = async () => {
//     // Show a confirmation dialog
//     if (window.confirm("Are you sure you want to delete your account? This action is permanent.")) {
//       const userId = localStorage.getItem("userId");
//       try {
//         await deleteAccount(userId);
//         alert("Account deleted successfully.");
//         localStorage.clear(); // Clear token and userId
//         navigate("/login"); // Redirect to login
//       } catch (err) {
//         console.error("Error deleting account:", err);
//         alert("Could not delete account. Please try again.");
//       }
//     }
//   };

//   // --- ADD THIS NEW FUNCTION ---
//   const handleFaqClick = async () => {
//     try {
//       const { data } = await getHelpArticles();
//       console.log("Fetched FAQs:", data);
//       alert("Fetched FAQs. Check the console (F12) to see the data.");
//     } catch (err) {
//       console.error("Error fetching FAQs:", err);
//     }
//   };


//   return (
//     <div style={{ width: "100%" }} className="bg-gray-50 min-h-screen px-4 pb-10">
//       {/* ... (all your existing Header, Invite, and Streak JSX) ... */}
      
//       {/* ... (keep your General Settings and Notifications sections) ... */}

//       {/* ... (keep your Security section) ... */}


//       {/* --- UPDATE THIS SECTION --- */}
//       <Section title="Help & Support" items={[
//         { icon: <FiHelpCircle />, label: "FAQs", onClick: handleFaqClick }, // Updated
//         { icon: <FiMessageCircle />, label: "Live Chat" },
//         { icon: <FiStar />, label: "Feature Request" },
//         { icon: <FiGift />, label: "What’s New" },
//       ]} />
      
//       {/* ... (keep your Feedback section) ... */}

//       {/* --- UPDATE THIS SECTION --- */}
//       <Section title="Danger Zone" items={[
//         { icon: <FiTrash2 />, label: "Delete Account", danger: true, onClick: handleDeleteAccount }, // Updated
//       ]} />

//       {/* ... (keep your Footer) ... */}
//     </div>
//   );
// }

// src/pages/SettingsPage.jsx
import React, { useState, useEffect } from "react"; // ✨ Import useState & useEffect
import { FiUser, FiCreditCard, FiCpu, FiBell, FiMail, FiVolume2, FiLock, FiShare2, FiKey, FiHelpCircle, FiMessageCircle, FiStar, FiGift, FiLogOut, FiTrash2, FiShield,FiSettings,FiUpload,FiBarChart2 } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import Section from "../components/Section";
import frameMain from "../assets/Frame.jpg";
import avatar from "../assets/Avatar.jpg";
import { deleteAccount, getHelpArticles } from "../api/api";
import { api } from "../api/api"; // ✨ Import the API instance

export default function SettingsPage() {
  const navigate = useNavigate();

  // ✨ STATE for streak data
  const [streakData, setStreakData] = useState(null);
  const [loadingStreak, setLoadingStreak] = useState(true);

  // ✨ FETCH streak data on page load
  useEffect(() => {
    const fetchStreakData = async () => {
      const userId = localStorage.getItem("userId");
      if (!userId) {
        console.error("No user ID found.");
        setLoadingStreak(false);
        return;
      }

      try {
        const response = await api.get(`/streak/${userId}`);
        setStreakData(response.data);
      } catch (err) {
        console.error("Error fetching streak data:", err);
      } finally {
        setLoadingStreak(false);
      }
    };

    fetchStreakData();
  }, []); // Empty array ensures this runs only once

// --- ADD THIS NEW FUNCTION ---
  const handleDeleteAccount = async () => {
    // Show a confirmation dialog
    if (window.confirm("Are you sure you want to delete your account? This action is permanent.")) {
      const userId = localStorage.getItem("userId");
      try {
        await deleteAccount(userId);
        alert("Account deleted successfully.");
        localStorage.clear(); // Clear token and userId
        navigate("/login"); // Redirect to login
      } catch (err) {
        console.error("Error deleting account:", err);
        alert("Could not delete account. Please try again.");
      }
    }
  };

  // --- ADD THIS NEW FUNCTION ---
  const handleFaqClick = async () => {
    try {
      const { data } = await getHelpArticles();
      console.log("Fetched FAQs:", data);
      alert("Fetched FAQs. Check the console (F12) to see the data.");
    } catch (err) {
      console.error("Error fetching FAQs:", err);
    }
  };

  return (
    <div style={{ width: "100%" }} className="bg-gray-50 min-h-screen px-4 pb-10">
      {/* Header */}
      <div className="relative w-full">
        {/* Cover Image */}
        <img
          src={frameMain}
          alt="cover"
          className="w-full h-40 md:h-64 object-cover bg-gradient-to-r from-blue-200 via-blue-300 to-blue-400"
        />

        {/* Avatar + Icons */}
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 flex items-center justify-center gap-6">

          {/* Left Icon (Settings) */}
          <button className="bg-white rounded-full p-3 shadow-md hover:shadow-lg transition">
            <FiSettings className="text-gray-700 text-xl" />
          </button>

          {/* Profile Image */}
          <div className="relative">
            <img
              src={avatar}
              alt="profile"
              className="w-24 h-24 md:w-28 md:h-28 rounded-full border-4 border-white shadow-xl object-cover"
            />
            {/* Upload icon on profile */}
            <div className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full shadow-md cursor-pointer hover:bg-blue-700 transition">
              <FiUpload size={16} />
            </div>
          </div>

          {/* Right Icon (Record / Stats) */}
          <button className="bg-white rounded-full p-3 shadow-md hover:shadow-lg transition">
            <FiBarChart2 className="text-gray-700 text-xl" />
          </button>
        </div>
      </div>



      {/* Invite Section */}
      <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
        <p className="text-gray-700 font-medium mb-1">Invite Friend To Get Healthier & Get Coupons!</p>
        <button className="text-blue-600 text-sm font-semibold">Invite Friend →</button>
      </div>

      {/* Streak Section (✨ THIS IS THE UPDATED PART) */}
      <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
        <div className="flex justify-between">
          <h3 className="font-semibold text-gray-800">Total Streak</h3>
          <button onClick={() => navigate("/settings/streak")}>See All</button>
        </div>
        {loadingStreak ? (
          <p className="text-2xl font-bold mt-2">... days</p> // Loading state
        ) : (
          <p className="text-2xl font-bold mt-2">
            {/* Use the dynamic streak count, with a fallback to 0 */}
            {streakData ? streakData.current_streak : 0} days
          </p>
        )}
        <p className="text-pink-500 mt-1">🔥 You’re on fire! Keep using the app to get benefits!</p>
      </div>

      {/* General Settings */}
      <Section title="General Settings" items={[
        { icon: <FiUser />, label: "Profile Settings", onClick: () => navigate("/profile-settings") },
        { icon: <FiCreditCard />, label: "Subscription & Billing" },
      ]} />

      {/* Notifications */}
      <Section title="Notifications" items={[
        { icon: <FiBell />, label: "Health Reminder" },
        { icon: <FiCpu />, label: "Insight Update", onClick: () => navigate("/notification-settings") },
        { icon: <FiMail />, label: "Email Notification" },
        { icon: <FiVolume2 />, label: "Sound Notification" },
      ]} />

      {/* Security */}
      <Section
        title="Security & Privacy"
        items={[
          { icon: <FiLock />, label: "Change Password", onClick: () => navigate("/change-password") },
          { icon: <FiShare2 />, label: "Data Sharing", },
          { icon: <FiKey />, label: "Change Passcode", onClick: () => navigate("/passcode-protection") },
          // ✅ New General Security option
          { icon: <FiShield />, label: "General Security", onClick: () => navigate("/security-settings") },
        ]}
      />

      {/* Help */}
      <Section title="Help & Support" items={[
        { icon: <FiHelpCircle />, label: "FAQs",onClick: handleFaqClick },
        { icon: <FiMessageCircle />, label: "Live Chat" },
        { icon: <FiStar />, label: "Feature Request" },
        { icon: <FiGift />, label: "What’s New" },
      ]} />
      {/* feedback */}
      <Section title="Feedback" items={[
        { icon: <FiMessageCircle />, label: "Send Feedback" , onClick:()=>navigate("/feedback") },
      ]} />

      {/* Danger Zone */}
      <Section title="Danger Zone" items={[
        { icon: <FiTrash2 />, label: "Delete Account", danger: true,onClick: handleDeleteAccount },
      ]} />

      {/* Footer */}
      <div className="text-center mt-6">
        <button className="text-blue-600 font-medium mb-3 flex items-center justify-center mx-auto gap-2">
          <FiLogOut /> Sign Out
        </button>
        <p className="text-gray-400 text-xs">
          fitfare v2.6.2_bugfix8 © 2028
        </p>
      </div>
    </div>
  );
}