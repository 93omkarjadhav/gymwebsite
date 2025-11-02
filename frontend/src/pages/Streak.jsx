// import React from "react";
// import { ArrowLeft } from "lucide-react";
// import streakImg from '../assets/streakImg.jpg';

// const Streak = () => {
//     const streakDays = [
//         { day: "Mon", status: "missed" },
//         { day: "Tue", status: "done" },
//         { day: "Wed", status: "done" },
//         { day: "Thu", status: "done" },
//         { day: "Fri", status: "pending" },
//         { day: "Sat", status: "pending" },
//         { day: "Sun", status: "pending" },
//     ];

//     return (
//         <div style={{ width:"100%" }} className="min-h-screen bg-white px-6 py-8 flex flex-col items-center">
//             {/* Top Header */}
//             <div className="w-full flex items-center mb-8">
//                 <ArrowLeft className="text-gray-700" />
//                 <p className="text-gray-700 text-lg ml-2">Streak</p>
//             </div>

//             {/* Center Streak Icon */}
//             <div className="flex flex-col items-center">
//                 <div className="relative flex items-center justify-center">
//                     <div className="absolute w-48 h-48 rounded-full border-4 border-gray-100"></div>
//                     <div className="absolute w-36 h-36 rounded-full border-4 border-gray-100"></div>
//                     <div className="absolute w-24 h-24 rounded-full border-4 border-gray-100"></div>
//                     <div style={{
//                         backgroundImage: `url('${streakImg}')`,
//                         backgroundSize: 'cover',
//                         backgroundPosition: 'center',
//                     }} className="flex flex-col items-center justify-center  w-20 h-20  rounded-full text-white text-3xl font-bold">

//                         3
//                     </div>
//                 </div>

//             </div>
//             <p className="text-gray-800 text-lg mt-20 font-medium">
//                 day streak this week!
//             </p>
//             {/* Days Row */}
//             <div className="flex justify-center gap-4 mt-8">
//                 {streakDays.map((d, i) => (
//                     <div key={i} className="flex flex-col items-center">
//                         <div
//                             className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${d.status === "done"
//                                 ? "bg-orange-400 border-orange-400 text-white"
//                                 : d.status === "missed"
//                                     ? "bg-red-500 border-red-500 text-white"
//                                     : "border-gray-300 text-gray-400"
//                                 }`}
//                         >
//                             {d.status === "done" ? "✓" : d.status === "missed" ? "✕" : ""}
//                         </div>
//                         <p className="text-sm text-gray-600 mt-1">{d.day}</p>
//                     </div>
//                 ))}
//             </div>

//             {/* Longest Streak Section */}
//             <div className="mt-12 text-center">
//                 <h2 className="text-3xl font-bold text-gray-800">22</h2>
//                 <p className="text-lg font-semibold text-gray-700">Longest Streak</p>
//                 <p className="text-gray-500 mt-2">
//                     You are on fire! Keep using the app to gain more streak!
//                 </p>
//             </div>
//         </div>
//     );
// };

// export default Streak;

// src/pages/Streak.jsx
import React, { useState, useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import streakImg from '../assets/streakImg.jpg';
import { useNavigate } from "react-router-dom";
import { api } from '../api/api'; // Assuming 'api' is the default export

const Streak = () => {
    const navigate = useNavigate();
    const [streakData, setStreakData] = useState(null);
    const [loading, setLoading] = useState(true);

    // This runs when the page loads
    useEffect(() => {
        const fetchStreakData = async () => {
            // Get the userId we saved during login
            const userId = localStorage.getItem("userId");
            
            if (!userId) {
                console.error("No user ID found. User might not be logged in.");
                setLoading(false);
                // Optionally, redirect to login
                // navigate("/login"); 
                return;
            }

            try {
                // Call the GET /api/streak/:userId API
                // We need to define this in api.js or use the 'api' instance directly
                // Let's create a new API function in api.js (see note below)
                // For now, let's assume you've added it:
                // const response = await getStreakData(userId); 
                
                // --- OR, let's just use the 'api' instance directly ---
                const response = await api.get(`/streak/${userId}`);
                
                setStreakData(response.data);
            } catch (err) {
                console.error("Error fetching streak data:", err);
            } finally {
                setLoading(false);
            }
        };
//$2b$10$5bn/VKaCK1q96qu/184d6ePPPMlWjfZj9.rcSLVpkR5eRRFfhIpXe
        fetchStreakData();
    }, []); // The empty array [] means this runs only once

    // Helper to format the weekly status object into an array
    const getStreakDays = () => {
        if (!streakData || !streakData.weekly_status) {
            // Return a default array while loading
            return [
                { day: "Mon", status: "pending" }, { day: "Tue", status: "pending" },
                { day: "Wed", status: "pending" }, { day: "Thu", status: "pending" },
                { day: "Fri", status: "pending" }, { day: "Sat", status: "pending" },
                { day: "Sun", status: "pending" }
            ];
        }
        
        // Map the backend object to the frontend array structure
        const status = streakData.weekly_status;
        return [
            { day: "Mon", status: status.mon }, { day: "Tue", status: status.tue },
            { day: "Wed", status: status.wed }, { day: "Thu", status: status.thu },
            { day: "Fri", status: status.fri }, { day: "Sat", status: status.sat },
            { day: "Sun", status: status.sun }
        ];
    };

    const streakDays = getStreakDays();
    
    // --- Render loading state ---
    if (loading) {
        return <div className="min-h-screen bg-white p-8 text-center">Loading streak...</div>;
    }

    // --- Render actual content ---
    return (
        <div style={{ width:"100%" }} className="min-h-screen bg-white px-6 py-8 flex flex-col items-center">
            {/* Top Header */}
            <div className="w-full flex items-center mb-8">
                <ArrowLeft className="text-gray-700 cursor-pointer" onClick={() => navigate(-1)} />
                <p className="text-gray-700 text-lg ml-2">Streak</p>
            </div>

            {/* Center Streak Icon */}
            <div className="flex flex-col items-center">
                <div className="relative flex items-center justify-center">
                    <div className="absolute w-48 h-48 rounded-full border-4 border-gray-100"></div>
                    <div className="absolute w-36 h-36 rounded-full border-4 border-gray-100"></div>
                    <div className="absolute w-24 h-24 rounded-full border-4 border-gray-100"></div>
                    <div style={{
                        backgroundImage: `url('${streakImg}')`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }} className="flex flex-col items-center justify-center w-20 h-20 rounded-full text-white text-3xl font-bold">
                        
                        {/* --- DYNAMIC DATA --- */}
                        {streakData ? streakData.current_streak : 0}

                    </div>
                </div>
            </div>
            <p className="text-gray-800 text-lg mt-20 font-medium">
                day streak this week!
            </p>
            {/* Days Row */}
            <div className="flex justify-center gap-4 mt-8">
                {streakDays.map((d, i) => (
                    <div key={i} className="flex flex-col items-center">
                        <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                                d.status === "done"
                                ? "bg-orange-400 border-orange-400 text-white"
                                : d.status === "missed"
                                ? "bg-red-500 border-red-500 text-white"
                                : "border-gray-300 text-gray-400"
                            }`}
                        >
                            {d.status === "done" ? "✓" : d.status === "missed" ? "✕" : ""}
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{d.day}</p>
                    </div>
                ))}
            </div>

            {/* Longest Streak Section */}
            <div className="mt-12 text-center">
                
                {/* --- DYNAMIC DATA --- */}
                <h2 className="text-3xl font-bold text-gray-800">
                    {streakData ? streakData.longest_streak : 0}
                </h2>
                
                <p className="text-lg font-semibold text-gray-700">Longest Streak</p>
                <p className="text-gray-500 mt-2">
                    You are on fire! Keep using the app to gain more streak!
                </p>
            </div>
        </div>
    );
};

export default Streak;