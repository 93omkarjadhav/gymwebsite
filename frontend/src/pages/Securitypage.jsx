// // src/pages/SecuritySettings.jsx
// import { useState } from "react";

// export default function SecuritySettings() {
//     const [settings, setSettings] = useState({
//         enablePin: false,
//         biometricLogin: false,
//         rememberLogin: true,
//         useFaceId: false,
//         accountRecovery: true,
//     });

//     const toggleSetting = (key) => {
//         setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
//     };

//     return (
//         <div style={{ width:"100%" }} className="p-5 bg-gray-50 min-h-screen">
//             <h2 className="text-2xl font-semibold mb-2 text-gray-800">Security Settings</h2>
//             <p className="text-sm text-gray-500 mb-6">
//                 Your health privacy matters. Control and own your data here.
//             </p>

//             <div className="space-y-4">
//                 {/* ENABLE PIN CODE */}
//                 <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm">
//                     <div>
//                         <h4 className="font-medium text-gray-700">Enable Pin Code</h4>
//                         <p className="text-sm text-gray-400">Shake your phone to randomize your account balances.</p>
//                     </div>
//                     <label className="relative inline-flex items-center cursor-pointer">
//                         <input
//                             type="checkbox"
//                             checked={settings.enablePin}
//                             onChange={() => toggleSetting("enablePin")}
//                             className="sr-only peer"
//                         />
//                         <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
//                     </label>
//                 </div>

//                 {/* BIOMETRIC LOGIN */}
//                 <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm">
//                     <div>
//                         <h4 className="font-medium text-gray-700">Biometric Login</h4>
//                         <p className="text-sm text-gray-400">Shake your phone to randomize your account balances.</p>
//                     </div>
//                     <button className="text-blue-500">{'>'}</button>
//                 </div>

//                 {/* REMEMBER LOGIN */}
//                 <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm">
//                     <div>
//                         <h4 className="font-medium text-gray-700">Remember Login</h4>
//                     </div>
//                     <label className="relative inline-flex items-center cursor-pointer">
//                         <input
//                             type="checkbox"
//                             checked={settings.rememberLogin}
//                             onChange={() => toggleSetting("rememberLogin")}
//                             className="sr-only peer"
//                         />
//                         <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
//                     </label>
//                 </div>

//                 {/* USE FACE ID */}
//                 <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm">
//                     <div>
//                         <h4 className="font-medium text-gray-700">Use FaceID</h4>
//                     </div>
//                     <label className="relative inline-flex items-center cursor-pointer">
//                         <input
//                             type="checkbox"
//                             checked={settings.useFaceId}
//                             onChange={() => toggleSetting("useFaceId")}
//                             className="sr-only peer"
//                         />
//                         <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
//                     </label>
//                 </div>

//                 {/* ACCOUNT RECOVERY */}
//                 <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm">
//                     <div>
//                         <h4 className="font-medium text-gray-700">Account Recovery</h4>
//                     </div>
//                     <label className="relative inline-flex items-center cursor-pointer">
//                         <input
//                             type="checkbox"
//                             checked={settings.accountRecovery}
//                             onChange={() => toggleSetting("accountRecovery")}
//                             className="sr-only peer"
//                         />
//                         <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-checked:bg-blue-600 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full"></div>
//                     </label>
//                 </div>

//                 {/* LOG OUT FROM ALL DEVICES */}
//                 <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm">
//                     <div>
//                         <h4 className="font-medium text-gray-700">Log Out From All Devices</h4>
//                         <p className="text-sm text-gray-400">Shake your phone to randomize your account balances.</p>
//                     </div>
//                     <button className="text-blue-500">{'>'}</button>
//                 </div>
//             </div>
//         </div>
//     );
// }

// src/pages/Securitypage.jsx
import { useState, useEffect } from "react"; // Added useEffect
import { useNavigate } from "react-router-dom"; // Added for navigation
import { api } from "../api/api"; // Import API base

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

export default function SecuritySettings() {
    const [settings, setSettings] = useState({
        enablePin: false,
        biometricLogin: false, // Note: This is a button, not a toggle
        rememberLogin: true,
        useFaceId: false,
        accountRecovery: true,
    });
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    // --- NEW: Fetch settings on page load ---
    useEffect(() => {
        const fetchSettings = async () => {
            const userId = localStorage.getItem("userId");
            if (!userId) {
                navigate("/login");
                return;
            }
            try {
                const { data } = await api.get(`/security/${userId}`);
                // Map snake_case from DB to camelCase in state
                setSettings({
                    enablePin: data.enable_pin,
                    biometricLogin: data.biometric_login, // Not really used by a toggle
                    rememberLogin: data.remember_login,
                    useFaceId: data.use_face_id,
                    accountRecovery: data.account_recovery,
                });
            } catch (err) {
                console.error("Error fetching security settings:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchSettings();
    }, [navigate]);


    // --- UPDATED: Handle toggle and auto-save ---
    const toggleSetting = async (key) => {
        const userId = localStorage.getItem("userId");
        
        // 1. Calculate new state
        const newSettings = {
            ...settings,
            [key]: !settings[key],
        };
        
        // 2. Update UI
        setSettings(newSettings);

        // 3. Call API
        try {
            await api.put(`/security/${userId}`, newSettings);
        } catch (err) {
            console.error("Error updating security settings:", err);
            setSettings(settings); // Revert on error
            alert("Error saving settings.");
        }
    };

    if (loading) {
        return <div className="p-5 bg-gray-50 min-h-screen">Loading...</div>;
    }

    return (
        <div style={{ width:"100%" }} className="p-5 bg-gray-50 min-h-screen">
            <h2 className="text-2xl font-semibold mb-2 text-gray-800">Security Settings</h2>
            <p className="text-sm text-gray-500 mb-6">
                Your health privacy matters. Control and own your data here.
            </p>

            <div className="space-y-4">
                {/* ENABLE PIN CODE */}
                <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm">
                    <div>
                        <h4 className="font-medium text-gray-700">Enable Pin Code</h4>
                        <p className="text-sm text-gray-400">Shake your phone to randomize your account balances.</p>
                    </div>
                    <ToggleSwitch
                        checked={settings.enablePin}
                        onChange={() => toggleSetting("enablePin")}
                    />
                </div>

                {/* BIOMETRIC LOGIN (This is a button, not a toggle) */}
                <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm">
                    <div>
                        <h4 className="font-medium text-gray-700">Biometric Login</h4>
                        <p className="text-sm text-gray-400">Shake your phone to randomize your account balances.</p>
                    </div>
                    <button className="text-blue-500">{'>'}</button>
                </div>

                {/* REMEMBER LOGIN */}
                <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm">
                    <div>
                        <h4 className="font-medium text-gray-700">Remember Login</h4>
                    </div>
                    <ToggleSwitch
                        checked={settings.rememberLogin}
                        onChange={() => toggleSetting("rememberLogin")}
                    />
                </div>

                {/* USE FACE ID */}
                <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm">
                    <div>
                        <h4 className="font-medium text-gray-700">Use FaceID</h4>
                    </div>
                    <ToggleSwitch
                        checked={settings.useFaceId}
                        onChange={() => toggleSetting("useFaceId")}
                    />
                </div>

                {/* ACCOUNT RECOVERY */}
                <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm">
                    <div>
                        <h4 className="font-medium text-gray-700">Account Recovery</h4>
                    </div>
                    <ToggleSwitch
                        checked={settings.accountRecovery}
                        onChange={() => toggleSetting("accountRecovery")}
                    />
                </div>

                {/* LOG OUT FROM ALL DEVICES */}
                <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm">
                    <div>
                        <h4 className="font-medium text-gray-700">Log Out From All Devices</h4>
                        <p className="text-sm text-gray-400">Shake your phone to randomize your account balances.</p>
                    </div>
                    <button className="text-blue-500">{'>'}</button>
                </div>
            </div>
        </div>
    );
}