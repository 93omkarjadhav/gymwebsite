// import { useState } from "react";
// import { FiBell, FiAlertCircle, FiCpu, FiCalendar } from "react-icons/fi";
// // import { FiBell, FiAlertCircle, FiCpu, FiCalendar } from "react-icons/fi";
// import { FaLeaf } from "react-icons/fa";

// export default function NotificationSettings() {
//   const [settings, setSettings] = useState({
//     activityReminder: false,
//     pushNotification: true,
//     nutritionReminder: true,
//     aiRecommendations: false,
//     weeklyInsight: false,
//   });

//   const handleToggle = (key) => {
//     setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
//   };

//   return (
//     <div style={{ width:"100%" }} className="p-6 bg-gray-50 min-h-screen">
//       <h2 className="text-2xl font-bold mb-1">Notification Settings</h2>
//       <p className="text-gray-500 mb-5">Change your notification here.</p>

//       {/* Health Reminder Section */}
//       <h3 className="text-lg font-semibold mb-2 text-gray-700">Health Reminder</h3>

//       <div className="bg-white rounded-2xl shadow-sm divide-y mb-6">
//         <div className="flex items-center justify-between p-4">
//           <div className="flex items-center space-x-3">
//             <FiBell className="text-blue-500 text-xl" />
//             <div>
//               <p className="font-medium text-gray-800">Activity Reminder</p>
//               <p className="text-gray-400 text-sm">
//                 Shake your phone to randomize your account balances.
//               </p>
//             </div>
//           </div>
//           <input
//             type="checkbox"
//             checked={settings.activityReminder}
//             onChange={() => handleToggle("activityReminder")}
//             className="toggle-checkbox"
//           />
//         </div>

//         <div className="flex items-center justify-between p-4">
//           <div className="flex items-center space-x-3">
//             <FiAlertCircle className="text-blue-500 text-xl" />
//             <div>
//               <p className="font-medium text-gray-800">Push Notification</p>
//               <p className="text-gray-400 text-sm">Enable push notification</p>
//             </div>
//           </div>
//           <input
//             type="checkbox"
//             checked={settings.pushNotification}
//             onChange={() => handleToggle("pushNotification")}
//             className="toggle-checkbox"
//           />
//         </div>

//         <div className="flex items-center justify-between p-4">
//           <div className="flex items-center space-x-3">
//             <FaLeaf className="text-blue-500 text-xl" />
//             <div>
//               <p className="font-medium text-gray-800">Nutrition Reminder</p>
//             </div>
//           </div>
//           <input
//             type="checkbox"
//             checked={settings.nutritionReminder}
//             onChange={() => handleToggle("nutritionReminder")}
//             className="toggle-checkbox"
//           />
//         </div>
//       </div>

//       {/* Insight Section */}
//       <h3 className="text-lg font-semibold mb-2 text-gray-700">Insight</h3>

//       <div className="bg-white rounded-2xl shadow-sm divide-y">
//         <div className="flex items-center justify-between p-4">
//           <div className="flex items-center space-x-3">
//             <FiCpu className="text-blue-500 text-xl" />
//             <div>
//               <p className="font-medium text-gray-800">AI Recommendations</p>
//             </div>
//           </div>
//           <input
//             type="checkbox"
//             checked={settings.aiRecommendations}
//             onChange={() => handleToggle("aiRecommendations")}
//             className="toggle-checkbox"
//           />
//         </div>

//         <div className="flex items-center justify-between p-4">
//           <div className="flex items-center space-x-3">
//             <FiCalendar className="text-blue-500 text-xl" />
//             <div>
//               <p className="font-medium text-gray-800">Weekly Insight</p>
//               <p className="text-gray-400 text-sm">
//                 Shake your phone to randomize your account balances.
//               </p>
//             </div>
//           </div>
//           <input
//             type="checkbox"
//             checked={settings.weeklyInsight}
//             onChange={() => handleToggle("weeklyInsight")}
//             className="toggle-checkbox"
//           />
//         </div>
//       </div>
//     </div>
//   );
// }

// src/pages/NotificationSettingPage.jsx
import { useState, useEffect } from "react"; // Added useEffect
import { FiBell, FiAlertCircle, FiCpu, FiCalendar } from "react-icons/fi";
import { FaLeaf } from "react-icons/fa";
import { getNotifications, updateNotifications } from "../api/api"; // Import API functions
import { useNavigate } from "react-router-dom"; // Import useNavigate

// --- NEW: A helper component for the toggles ---
const ToggleSwitch = ({ checked, onChange }) => (
  <label className="relative inline-flex items-center cursor-pointer">
    <input
      type="checkbox"
      checked={checked}
      onChange={onChange}
      className="sr-only peer"
    />
    <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
  </label>
);


export default function NotificationSettings() {
  const [settings, setSettings] = useState({
    activityReminder: false,
    pushNotification: false,
    nutritionReminder: false,
    aiRecommendations: false,
    weeklyInsight: false,
  });
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // --- NEW: Fetch settings on page load ---
  useEffect(() => {
    const fetchSettings = async () => {
      const userId = localStorage.getItem("userId");
      if (!userId) {
        navigate("/login"); // Redirect if not logged in
        return;
      }
      try {
        const { data } = await getNotifications(userId);
        // Map snake_case from DB to camelCase in state
        setSettings({
          activityReminder: data.activity_reminder,
          pushNotification: data.push_notification,
          nutritionReminder: data.nutrition_reminder,
          aiRecommendations: data.ai_recommendations,
          weeklyInsight: data.weekly_insight,
        });
      } catch (err) {
        console.error("Error fetching notification settings:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, [navigate]);

  // --- UPDATED: Handle toggle and auto-save ---
  const handleToggle = async (key) => {
    const userId = localStorage.getItem("userId");
    
    // 1. Calculate the new state
    const newSettings = {
      ...settings,
      [key]: !settings[key],
    };
    
    // 2. Update the UI immediately
    setSettings(newSettings);

    // 3. Send the entire new state to the backend
    try {
      await updateNotifications(userId, newSettings);
      // You could add a small "Saved!" message here
    } catch (err) {
      console.error("Error updating notification settings:", err);
      // Revert state on error
      setSettings(settings);
      alert("Error saving settings. Please try again.");
    }
  };

  if (loading) {
    return <div className="p-6 bg-gray-50 min-h-screen">Loading...</div>;
  }

  return (
    <div style={{ width:"100%" }} className="p-6 bg-gray-50 min-h-screen">
      <h2 className="text-2xl font-bold mb-1">Notification Settings</h2>
      <p className="text-gray-500 mb-5">Change your notification here.</p>

      {/* Health Reminder Section */}
      <h3 className="text-lg font-semibold mb-2 text-gray-700">Health Reminder</h3>
      <div className="bg-white rounded-2xl shadow-sm divide-y mb-6">
        
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <FiBell className="text-blue-500 text-xl" />
            <div>
              <p className="font-medium text-gray-800">Activity Reminder</p>
              <p className="text-gray-400 text-sm">
                Shake your phone to randomize your account balances.
              </p>
            </div>
          </div>
          <ToggleSwitch
            checked={settings.activityReminder}
            onChange={() => handleToggle("activityReminder")}
          />
        </div>

        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <FiAlertCircle className="text-blue-500 text-xl" />
            <div>
              <p className="font-medium text-gray-800">Push Notification</p>
              <p className="text-gray-400 text-sm">Enable push notification</p>
            </div>
          </div>
          <ToggleSwitch
            checked={settings.pushNotification}
            onChange={() => handleToggle("pushNotification")}
          />
        </div>

        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <FaLeaf className="text-blue-500 text-xl" />
            <div>
              <p className="font-medium text-gray-800">Nutrition Reminder</p>
            </div>
          </div>
          <ToggleSwitch
            checked={settings.nutritionReminder}
            onChange={() => handleToggle("nutritionReminder")}
          />
        </div>
      </div>

      {/* Insight Section */}
      <h3 className="text-lg font-semibold mb-2 text-gray-700">Insight</h3>
      <div className="bg-white rounded-2xl shadow-sm divide-y">
        
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <FiCpu className="text-blue-500 text-xl" />
            <div>
              <p className="font-medium text-gray-800">AI Recommendations</p>
            </div>
          </div>
          <ToggleSwitch
            checked={settings.aiRecommendations}
            onChange={() => handleToggle("aiRecommendations")}
          />
        </div>

        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <FiCalendar className="text-blue-500 text-xl" />
            <div>
              <p className="font-medium text-gray-800">Weekly Insight</p>
              <p className="text-gray-400 text-sm">
                Shake your phone to randomize your account balances.
              </p>
            </div>
          </div>
          <ToggleSwitch
            checked={settings.weeklyInsight}
            onChange={() => handleToggle("weeklyInsight")}
          />
        </div>
      </div>
    </div>
  );
}