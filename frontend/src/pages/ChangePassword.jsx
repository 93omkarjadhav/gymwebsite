// import React, { useState } from "react";
// import { FaLock } from "react-icons/fa";
// import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";

// const ChangePassword = () => {
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [validations, setValidations] = useState({
//     length: false,
//     upperLower: false,
//     number: false,
//     special: false,
//     common: false,
//   });

//   const validatePassword = (value) => {
//     setPassword(value);
//     const checks = {
//       length: value.length >= 8,
//       upperLower: /(?=.*[a-z])(?=.*[A-Z])/.test(value),
//       number: /(?=.*\d)/.test(value),
//       special: /(?=.*[!@#$%^&*])/.test(value),
//       common: !["password", "12345678", "qwerty"].includes(value.toLowerCase()),
//     };
//     setValidations(checks);
//   };

//   const isAllValid = Object.values(validations).every(Boolean);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!isAllValid) return alert("Please enter a valid password!");

//     const response = await fetch("http://localhost:5000/api/change-password", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ password }),
//     });

//     const data = await response.json();
//     if (data.success) alert("Password changed successfully!");
//     else alert("Error changing password!");
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gray-50 px-4">
//       <div className="w-full max-w-sm bg-white p-6 rounded-2xl shadow-md text-center">
//         <div className="flex flex-col items-center mb-6">
//           <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-2">
//             <FaLock className="text-blue-500 text-2xl" />
//           </div>
//           <h2 className="text-2xl font-semibold text-gray-800">Change password</h2>
//           <p className="text-gray-500 text-sm mt-1">
//             Change your password in here.
//           </p>
//         </div>

//         <form onSubmit={handleSubmit}>
//           <div className="relative mb-4">
//             <FaLock className="absolute left-3 top-3 text-gray-400 text-lg" />
//             <input
//               type={showPassword ? "text" : "password"}
//               placeholder="Enter password..."
//               className="w-full border rounded-xl pl-10 pr-10 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
//               value={password}
//               onChange={(e) => validatePassword(e.target.value)}
//             />
//             <button
//               type="button"
//               onClick={() => setShowPassword(!showPassword)}
//               className="absolute right-3 top-3 text-gray-400 text-lg"
//             >
//               {showPassword ? <IoEyeOffOutline /> : <IoEyeOutline />}
//             </button>
//           </div>

//           {password && (
//             <ul className="text-left text-sm mb-6 space-y-1">
//               <li className={validations.length ? "text-blue-600" : "text-gray-400"}>
//                 ✅ Must be a minimum of 8 characters
//               </li>
//               <li className={validations.upperLower ? "text-blue-600" : "text-gray-400"}>
//                 ✅ One uppercase and lowercase letter
//               </li>
//               <li className={validations.number ? "text-blue-600" : "text-gray-400"}>
//                 ✅ One number
//               </li>
//               <li className={validations.special ? "text-blue-600" : "text-gray-400"}>
//                 ✅ Must contain special character
//               </li>
//               <li className={validations.common ? "text-blue-600" : "text-gray-400"}>
//                 ✅ Must not be common
//               </li>
//             </ul>
//           )}

//           <button
//             type="submit"
//             disabled={!isAllValid}
//             className={`w-full py-2 rounded-xl text-white font-medium transition-all ${
//               isAllValid
//                 ? "bg-blue-600 hover:bg-blue-700"
//                 : "bg-blue-200 cursor-not-allowed"
//             }`}
//           >
//             Change Password →
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default ChangePassword;


// src/pages/ChangePassword.jsx
import React, { useState } from "react";
import { FaLock } from "react-icons/fa";
import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";
import { changePassword } from "../api/api"; // Import API function
import { useNavigate } from "react-router-dom"; // Import for navigation

const ChangePassword = () => {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [validations, setValidations] = useState({
    length: false,
    upperLower: false,
    number: false,
    special: false,
    common: false,
  });
  const [message, setMessage] = useState(null); // For messages
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validatePassword = (value) => {
    setPassword(value);
    const checks = {
      length: value.length >= 8,
      upperLower: /(?=.*[a-z])(?=.*[A-Z])/.test(value),
      number: /(?=.*\d)/.test(value),
      special: /(?=.*[!@#$%^&*])/.test(value),
      common: !["password", "12345678", "qwerty"].includes(value.toLowerCase()),
    };
    setValidations(checks);
  };

  const isAllValid = Object.values(validations).every(Boolean);

  // --- UPDATED: Handle form submit ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAllValid) {
        setMessage({ type: "error", text: "Please enter a valid password!" });
        return;
    }

    setLoading(true);
    setMessage(null);

    const userId = localStorage.getItem("userId");
    if (!userId) {
        setMessage({ type: "error", text: "You are not logged in." });
        setLoading(false);
        return;
    }

    try {
      // Use the imported API function
      const { data } = await changePassword(userId, { password });

      if (data.success) {
        setMessage({ type: "success", text: "Password changed successfully!" });
        setPassword(""); // Clear form
        setValidations({}); // Clear validations
        // Redirect after 2 seconds
        setTimeout(() => navigate("/settings"), 2000);
      } else {
        setMessage({ type: "error", text: "Error changing password." });
      }
    } catch (err) {
      console.error("Error changing password:", err);
      setMessage({ type: "error", text: "Error changing password." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 px-4">
      <div className="w-full max-w-sm bg-white p-6 rounded-2xl shadow-md text-center">
        <div className="flex flex-col items-center mb-6">
          <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-2">
            <FaLock className="text-blue-500 text-2xl" />
          </div>
          <h2 className="text-2xl font-semibold text-gray-800">Change password</h2>
          <p className="text-gray-500 text-sm mt-1">
            Change your password in here.
          </p>
        </div>

        {/* --- NEW: Show success/error messages --- */}
        {message && (
          <div className={`p-3 rounded-lg mb-4 text-center ${
            message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {message.text}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="relative mb-4">
            <FaLock className="absolute left-3 top-3 text-gray-400 text-lg" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter password..."
              className="w-full border rounded-xl pl-10 pr-10 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-400"
              value={password}
              onChange={(e) => validatePassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-gray-400 text-lg"
            >
              {showPassword ? <IoEyeOffOutline /> : <IoEyeOutline />}
            </button>
          </div>

          {password && (
            <ul className="text-left text-sm mb-6 space-y-1">
              {/* ...validation list items... */}
               <li className={validations.length ? "text-blue-600" : "text-gray-400"}>
                 ✅ Must be a minimum of 8 characters
               </li>
               <li className={validations.upperLower ? "text-blue-600" : "text-gray-400"}>
                 ✅ One uppercase and lowercase letter
               </li>
               <li className={validations.number ? "text-blue-600" : "text-gray-400"}>
                 ✅ One number
               </li>
               <li className={validations.special ? "text-blue-600" : "text-gray-400"}>
                 ✅ Must contain special character
               </li>
               <li className={validations.common ? "text-blue-600" : "text-gray-400"}>
                 ✅ Must not be common
               </li>
            </ul>
          )}

          <button
            type="submit"
            disabled={!isAllValid || loading}
            className={`w-full py-2 rounded-xl text-white font-medium transition-all ${
              isAllValid && !loading
                ? "bg-blue-600 hover:bg-blue-700"
                : "bg-blue-200 cursor-not-allowed"
            }`}
          >
            {loading ? "Saving..." : "Change Password →"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChangePassword;