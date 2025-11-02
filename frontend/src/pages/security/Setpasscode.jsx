// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const SetPasscode = () => {
//   const [passcode, setPasscode] = useState("");
//   const navigate = useNavigate();

//   const handleKeyPress = (num) => {
//     if (passcode.length < 4) {
//       setPasscode((prev) => prev + num);
//     }
//   };

//   const handleBackspace = () => {
//     setPasscode((prev) => prev.slice(0, -1));
//   };

//   const handleSubmit = () => {
//     if (passcode.length === 4) {
//       // Save passcode logic (API call)
//       navigate("/add-passcode");
//     }
//   };

//   return (
//     <div className="flex flex-col items-center justify-between min-h-screen p-4 bg-gray-50">
//       <div className="mt-16 text-center">
//         <h1 className="text-2xl font-bold text-gray-900">Set Passcode</h1>
//         <p className="text-gray-500 mt-2">
//           Add an extra layer of security with passcode protection.
//         </p>

//         {/* Dots */}
//         <div className="flex justify-center gap-3 mt-6">
//           {[...Array(4)].map((_, i) => (
//             <div
//               key={i}
//               className={`w-5 h-5 rounded-full border-2 border-blue-500 transition ${
//                 passcode[i] ? "bg-blue-500" : "bg-transparent"
//               }`}
//             ></div>
//           ))}
//         </div>
//       </div>

//       {/* Numeric keypad */}
//       <div className="grid grid-cols-3 gap-4 mb-8 w-full max-w-xs">
//         {[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "←"].map((key, i) => (
//           <button
//             key={i}
//             onClick={() =>
//               key === "←"
//                 ? handleBackspace()
//                 : key !== ""
//                 ? handleKeyPress(key)
//                 : null
//             }
//             className="text-2xl font-semibold text-gray-800 bg-white shadow-md rounded-full py-3 hover:bg-blue-50 transition"
//           >
//             {key}
//           </button>
//         ))}
//       </div>

//       <button
//         onClick={handleSubmit}
//         disabled={passcode.length < 4}
//         className={`w-full sm:w-auto px-8 py-3 rounded-xl text-lg font-semibold transition ${
//           passcode.length === 4
//             ? "bg-blue-600 hover:bg-blue-700 text-white"
//             : "bg-gray-300 text-gray-600 cursor-not-allowed"
//         }`}
//       >
//         Confirm Passcode
//       </button>
//     </div>
//   );
// };

// export default SetPasscode;

// src/pages/security/Setpasscode.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { setPasscodee } from "../../api/api"; // Import API function

const SetPasscode = () => {
  const [passcode, setPasscode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleKeyPress = (num) => {
    if (passcode.length < 4) {
      setPasscode((prev) => prev + num);
      setError(null); // Clear error on new keypress
    }
  };

  const handleBackspace = () => {
    setPasscode((prev) => prev.slice(0, -1));
  };

  // --- UPDATED: Handle form submit ---
  const handleSubmit = async () => {
    if (passcode.length !== 4) return;

    setLoading(true);
    setError(null);
    const userId = localStorage.getItem("userId");

    try {
      await setPasscodee(userId, { passcode });
      // The original code navigated to "/add-passcode".
      // Let's assume that's a "confirm passcode" screen.
      // For now, let's just go back to the settings page.
      alert("Passcode set successfully!");
      navigate("/security-settings");
    } catch (err) {
      console.error("Error setting passcode:", err);
      setError("Error setting passcode. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-between min-h-screen p-4 bg-gray-50">
      <div className="mt-16 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Set Passcode</h1>
        <p className="text-gray-500 mt-2">
          Add an extra layer of security with passcode protection.
        </p>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-6">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className={`w-5 h-5 rounded-full border-2 border-blue-500 transition ${
                passcode[i] ? "bg-blue-500" : "bg-transparent"
              }`}
            ></div>
          ))}
        </div>
        {/* --- NEW: Error message --- */}
        {error && (
            <p className="text-red-500 mt-4">{error}</p>
        )}
      </div>

      {/* Numeric keypad */}
      <div className="grid grid-cols-3 gap-4 mb-8 w-full max-w-xs">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "←"].map((key, i) => (
          <button
            key={i}
            onClick={() =>
              key === "←"
                ? handleBackspace()
                : key !== ""
                ? handleKeyPress(key)
                : null
            }
            disabled={loading}
            className="text-2xl font-semibold text-gray-800 bg-white shadow-md rounded-full py-3 hover:bg-blue-50 transition disabled:opacity-50"
          >
            {key}
          </button>
        ))}
      </div>

      <button
        onClick={handleSubmit}
        disabled={passcode.length < 4 || loading}
        className={`w-full sm:w-auto px-8 py-3 rounded-xl text-lg font-semibold transition ${
          passcode.length === 4 && !loading
            ? "bg-blue-600 hover:bg-blue-700 text-white"
            : "bg-gray-300 text-gray-600 cursor-not-allowed"
        }`}
      >
        {loading ? "Saving..." : "Confirm Passcode"}
      </button>
    </div>
  );
};

export default SetPasscode;