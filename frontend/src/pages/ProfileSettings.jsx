// import React, { useState } from "react";
// import { FaUser,FaLock, FaEnvelope, FaMapMarkerAlt, FaCalendarAlt, FaPhoneAlt } from "react-icons/fa";
// import { MdOutlineKeyboardArrowDown } from "react-icons/md";

// const ProfileSettings = () => {
//   const [profile, setProfile] = useState({
//     fullName: "",
//     country: "United States",
//     gender: "Female",
//     dob: "",
//     phone: "",
//     email: "",
//     address: "",
//   });
//   const [profileImage, setProfileImage] = useState(null);

//   // Handle input change
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setProfile({ ...profile, [name]: value });
//   };

//   // Handle image upload preview
//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setProfileImage(URL.createObjectURL(file));
//     }
//   };

//   // Handle form submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const response = await fetch("http://localhost:5000/api/update-profile", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(profile),
//     });

//     const data = await response.json();
//     if (data.success) alert("Profile updated successfully!");
//     else alert("Error updating profile!");
//   };

//   return (
//     <div  className="flex justify-center items-center min-h-screen bg-gray-50 px-4">
//       <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-6">
//         <h2 className="text-2xl font-semibold text-gray-800 text-center">
//           Profile Settings
//         </h2>
//         <p className="text-gray-500 text-center mb-6">
//           Your health privacy matters. Control and own your data here.
//         </p>

//         {/* Profile Image */}
//         <div className="flex flex-col items-center mb-6">
//           <div className="relative w-24 h-24">
//             <img
//               src={
//                 profileImage ||
//                 "https://cdn-icons-png.flaticon.com/512/847/847969.png"
//               }
//               alt="Profile"
//               className="w-full h-full object-cover rounded-full border-4 border-blue-100"
//             />
//             <label
//               htmlFor="upload"
//               className="absolute bottom-0 right-0 bg-blue-500 text-white text-sm rounded-full p-1 cursor-pointer"
//             >
//               +
//             </label>
//             <input
//               type="file"
//               id="upload"
//               className="hidden"
//               accept="image/*"
//               onChange={handleImageUpload}
//             />
//           </div>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           {/* Full Name */}
//           <div>
//             <label className="text-gray-600 text-sm font-medium">Full Name</label>
//             <div className="flex items-center border rounded-xl p-2 mt-1">
//               <FaUser className="text-gray-400 mr-2" />
//               <input
//                 type="text"
//                 name="fullName"
//                 placeholder="Enter your full name..."
//                 value={profile.fullName}
//                 onChange={handleChange}
//                 className="w-full outline-none text-gray-700"
//               />
//             </div>
//           </div>

//           {/* Country */}
//           <div>
//             <label className="text-gray-600 text-sm font-medium">
//               Country/Nationality
//             </label>
//             <div className="flex items-center border rounded-xl p-2 mt-1 justify-between">
//               <div className="flex items-center space-x-2">
//                 <img
//                   src="https://flagcdn.com/w20/us.png"
//                   alt="Flag"
//                   className="w-5 h-4"
//                 />
//                 <input
//                   type="text"
//                   name="country"
//                   value={profile.country}
//                   onChange={handleChange}
//                   className="outline-none text-gray-700 w-32"
//                 />
//               </div>
//               <MdOutlineKeyboardArrowDown className="text-gray-400 text-lg" />
//             </div>
//           </div>

//           {/* Gender */}
//           <div>
//             <label className="text-gray-600 text-sm font-medium">Gender</label>
//             <select
//               name="gender"
//               value={profile.gender}
//               onChange={handleChange}
//               className="w-full border rounded-xl p-2 mt-1 text-gray-700 outline-none"
//             >
//               <option>Female</option>
//               <option>Male</option>
//               <option>Other</option>
//             </select>
//           </div>

//           {/* DOB */}
//           <div>
//             <label className="text-gray-600 text-sm font-medium">
//               Date of Birth
//             </label>
//             <div className="flex items-center border rounded-xl p-2 mt-1">
//               <FaCalendarAlt className="text-gray-400 mr-2" />
//               <input
//                 type="date"
//                 name="dob"
//                 value={profile.dob}
//                 onChange={handleChange}
//                 className="w-full outline-none text-gray-700"
//               />
//             </div>
//           </div>

//           {/* Phone */}
//           <div>
//             <label className="text-gray-600 text-sm font-medium">Phone Number</label>
//             <div className="flex items-center border rounded-xl p-2 mt-1">
//               <img
//                 src="https://flagcdn.com/w20/gb.png"
//                 alt="Flag"
//                 className="w-5 h-4 mr-2"
//               />
//               <FaPhoneAlt className="text-gray-400 mr-2" />
//               <input
//                 type="text"
//                 name="phone"
//                 placeholder="+44 (000) 000-0000"
//                 value={profile.phone}
//                 onChange={handleChange}
//                 className="w-full outline-none text-gray-700"
//               />
//             </div>
//           </div>

//           {/* Email */}
//           <div>
//             <label className="text-gray-600 text-sm font-medium">Email Address</label>
//             <div className="flex items-center border rounded-xl p-2 mt-1">
//               <FaEnvelope className="text-gray-400 mr-2" />
//               <input
//                 type="email"
//                 name="email"
//                 placeholder="example@gmail.com"
//                 value={profile.email}
//                 onChange={handleChange}
//                 className="w-full outline-none text-gray-700"
//               />
//             </div>
//           </div>

//           {/* Address */}
//           <div>
//             <label className="text-gray-600 text-sm font-medium">Address</label>
//             <div className="flex items-center border rounded-xl p-2 mt-1">
//               <FaMapMarkerAlt className="text-gray-400 mr-2" />
//               <textarea
//                 name="address"
//                 placeholder="Enter your address..."
//                 rows="2"
//                 value={profile.address}
//                 onChange={handleChange}
//                 className="w-full outline-none text-gray-700 resize-none"
//               />
//             </div>
//           </div>

//           {/* Submit Button */}
//           <button
//             type="submit"
//             className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-medium mt-3 transition-all"
//           >
//             Update Profile ✓
//           </button>
//         </form>

//         <p className="text-center text-gray-400 text-xs mt-4 flex items-center justify-center">
//           <FaLock className="mr-1" /> Your profile information is safe with us and we
//           don’t share data to anyone.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default ProfileSettings;

// src/pages/ProfileSettings.jsx
// import React, { useState, useEffect } from "react"; // Added useEffect
// import { FaUser, FaLock, FaEnvelope, FaMapMarkerAlt, FaCalendarAlt, FaPhoneAlt } from "react-icons/fa";
// import { MdOutlineKeyboardArrowDown } from "react-icons/md";
// import { updateUserProfile, getUserProfile } from "../api/api"; // Import API functions

// const ProfileSettings = () => {
//   const [profile, setProfile] = useState({
//     fullName: "",
//     country: "United States",
//     gender: "Female",
//     dob: "",
//     phone: "",
//     email: "",
//     address: "",
//   });
//   const [profileImage, setProfileImage] = useState(null);
//   const [message, setMessage] = useState(null); // For success/error messages

//   // --- NEW: Fetch profile data on page load ---
//   useEffect(() => {
//     const fetchProfile = async () => {
//       const userId = localStorage.getItem("userId");
//       if (!userId) {
//         setMessage({ type: "error", text: "You must be logged in." });
//         return;
//       }
//       try {
//         const { data } = await getUserProfile(userId);
        
//         // Format the DOB for the <input type="date">
//         // The database might send a full timestamp, but the input needs YYYY-MM-DD
//         const formattedDob = data.dob ? new Date(data.dob).toISOString().split('T')[0] : "";
        
//         // Set the form with data from the backend
//         setProfile({
//           fullName: data.full_name || "",
//           country: data.country || "United States",
//           gender: data.gender || "Female",
//           dob: formattedDob,
//           phone: data.phone || "",
//           email: data.email || "",
//           address: data.address || "",
//         });
        
//         if (data.profile_image_url) {
//           setProfileImage(data.profile_image_url);
//         }
        
//       } catch (err) {
//         console.error("Error fetching profile:", err);
//         setMessage({ type: "error", text: "Could not load profile." });
//       }
//     };

//     fetchProfile();
//   }, []); // Empty array means run once on load

//   // Handle input change
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setProfile({ ...profile, [name]: value });
//   };

//   // Handle image upload preview
//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       setProfileImage(URL.createObjectURL(file));
//       // TODO: You'll need a separate API endpoint to upload the actual file
//     }
//   };

//   // --- UPDATED: Handle form submit ---
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage(null); // Clear previous messages
    
//     const userId = localStorage.getItem("userId");
//     if (!userId) {
//       setMessage({ type: "error", text: "You must be logged in." });
//       return;
//     }

//     // This converts your camelCase state to the snake_case for the API
//     const profileData = {
//       fullName: profile.fullName,
//       country: profile.country,
//       gender: profile.gender,
//       dob: profile.dob,
//       phone: profile.phone,
//       email: profile.email,
//       address: profile.address,
//     };

//     try {
//       // Use the API function
//       await updateUserProfile(userId, profileData);
//       setMessage({ type: "success", text: "Profile updated successfully!" });
//     } catch (err) {
//       console.error("Error updating profile:", err);
//       setMessage({ type: "error", text: "Error updating profile." });
//     }
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gray-50 px-4">
//       <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-6">
//         <h2 className="text-2xl font-semibold text-gray-800 text-center">
//           Profile Settings
//         </h2>
//         <p className="text-gray-500 text-center mb-6">
//           Your health privacy matters. Control and own your data here.
//         </p>

//         {/* --- NEW: Show success/error messages --- */}
//         {message && (
//           <div className={`p-3 rounded-lg mb-4 text-center ${
//             message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
//           }`}>
//             {message.text}
//           </div>
//         )}

//         {/* Profile Image */}
//         <div className="flex flex-col items-center mb-6">
//           <div className="relative w-24 h-24">
//             <img
//               src={
//                 profileImage ||
//                 "https://cdn-icons-png.flaticon.com/512/847/847969.png"
//               }
//               alt="Profile"
//               className="w-full h-full object-cover rounded-full border-4 border-blue-100"
//             />
//             <label
//               htmlFor="upload"
//               className="absolute bottom-0 right-0 bg-blue-500 text-white text-sm rounded-full p-1 cursor-pointer"
//             >
//               +
//             </label>
//             <input
//               type="file"
//               id="upload"
//               className="hidden"
//               accept="image/*"
//               onChange={handleImageUpload}
//             />
//           </div>
//         </div>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           {/* Full Name */}
//           <div>
//             <label className="text-gray-600 text-sm font-medium">Full Name</label>
//             <div className="flex items-center border rounded-xl p-2 mt-1">
//               <FaUser className="text-gray-400 mr-2" />
//               <input
//                 type="text"
//                 name="fullName"
//                 placeholder="Enter your full name..."
//                 value={profile.fullName}
//                 onChange={handleChange}
//                 className="w-full outline-none text-gray-700"
//               />
//             </div>
//           </div>

//           {/* Country */}
//           <div>
//             <label className="text-gray-600 text-sm font-medium">
//               Country/Nationality
//             </label>
//             <div className="flex items-center border rounded-xl p-2 mt-1 justify-between">
//               <div className="flex items-center space-x-2">
//                 <img
//                   src="https://flagcdn.com/w20/in.png" // This is static, but OK for now
//                   alt="Flag"
//                   className="w-5 h-4"
//                 />
//                 <input
//                   type="text"
//                   name="country"
//                   value={profile.country}
//                   onChange={handleChange}
//                   className="outline-none text-gray-700 w-32"
//                 />
//               </div>
//               <MdOutlineKeyboardArrowDown className="text-gray-400 text-lg" />
//             </div>
//           </div>

//           {/* Gender */}
//           <div>
//             <label className="text-gray-600 text-sm font-medium">Gender</label>
//             <select
//               name="gender"
//               value={profile.gender}
//               onChange={handleChange}
//               className="w-full border rounded-xl p-2 mt-1 text-gray-700 outline-none"
//             >
//               <option>Female</option>
//               <option>Male</option>
//               <option>Other</option>
//             </select>
//           </div>

//           {/* DOB */}
//           <div>
//             <label className="text-gray-600 text-sm font-medium">
//               Date of Birth
//             </label>
//             <div className="flex items-center border rounded-xl p-2 mt-1">
//               <FaCalendarAlt className="text-gray-400 mr-2" />
//               <input
//                 type="date"
//                 name="dob"
//                 value={profile.dob}
//                 onChange={handleChange}
//                 className="w-full outline-none text-gray-700"
//               />
//             </div>
//           </div>

//           {/* Phone */}
//           <div>
//             <label className="text-gray-600 text-sm font-medium">Phone Number</label>
//             <div className="flex items-center border rounded-xl p-2 mt-1">
//               <img
//                 src="https://flagcdn.com/w20/in.png" // Static
//                 alt="Flag"
//                 className="w-5 h-4 mr-2"
//               />
//               <FaPhoneAlt className="text-gray-400 mr-2" />
//               <input
//                 type="text"
//                 name="phone"
//                 placeholder="+91 (000) 000-0000"
//                 value={profile.phone}
//                 onChange={handleChange}
//                 className="w-full outline-none text-gray-700"
//               />
//             </div>
//           </div>

//           {/* Email */}
//           <div>
//             <label className="text-gray-600 text-sm font-medium">Email Address</label>
//             <div className="flex items-center border rounded-xl p-2 mt-1">
//               <FaEnvelope className="text-gray-400 mr-2" />
//               <input
//                 type="email"
//                 name="email"
//                 placeholder="example@gmail.com"
//                 value={profile.email}
//                 onChange={handleChange}
//                 className="w-full outline-none text-gray-700"
//               />
//             </div>
//           </div>

//           {/* Address */}
//           <div>
//             <label className="text-gray-600 text-sm font-medium">Address</label>
//             <div className="flex items-center border rounded-xl p-2 mt-1">
//               <FaMapMarkerAlt className="text-gray-400 mr-2" />
//               <textarea
//                 name="address"
//                 placeholder="Enter your address..."
//                 rows="2"
//                 value={profile.address}
//                 onChange={handleChange}
//                 className="w-full outline-none text-gray-700 resize-none"
//               />
//             </div>
//           </div>

//           {/* Submit Button */}
//           <button
//             type="submit"
//             className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-medium mt-3 transition-all"
//           >
//             Update Profile ✓
//           </button>
//         </form>

//         <p className="text-center text-gray-400 text-xs mt-4 flex items-center justify-center">
//           <FaLock className="mr-1" /> Your profile information is safe with us and we
//           don’t share data to anyone.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default ProfileSettings;

//---------------------------------------------
import React, { useState, useEffect } from "react";
import { FaUser, FaLock, FaEnvelope, FaMapMarkerAlt, FaCalendarAlt, FaPhoneAlt } from "react-icons/fa";
// MdOutlineKeyboardArrowDown is no longer needed unless you build a custom select
// import { MdOutlineKeyboardArrowDown } from "react-icons/md"; 
import { updateUserProfile, getUserProfile } from "../api/api"; // Import API functions

// ✨ NEW: Added a list of countries for the dropdown
const countries = [
  "United States", "India", "Canada", "United Kingdom", "Australia", "Germany", "France",
  "Japan", "China", "Brazil", "Argentina", "Mexico", "South Africa", "Nigeria",
  "Egypt", "Saudi Arabia", "United Arab Emirates", "Singapore", "New Zealand", "Russia"
  // Add more countries as needed
];

const ProfileSettings = () => {
  const [profile, setProfile] = useState({
    fullName: "",
    country: "United States", // This will be set by the fetch, "United States" is a fallback
    gender: "Female",
    dob: "",
    phone: "",
    email: "",
    address: "",
  });
  const [profileImage, setProfileImage] = useState(null);
  const [message, setMessage] = useState(null); // For success/error messages

  // --- Fetch profile data on page load (Unchanged) ---
  useEffect(() => {
    const fetchProfile = async () => {
      const userId = localStorage.getItem("userId");
      if (!userId) {
        setMessage({ type: "error", text: "You must be logged in." });
        return;
      }
      try {
        const { data } = await getUserProfile(userId);
        
        const formattedDob = data.dob ? new Date(data.dob).toISOString().split('T')[0] : "";
        
        // This will now correctly set the default value of the dropdown
        setProfile({
          fullName: data.full_name || "",
          country: data.country || "United States", 
          gender: data.gender || "Female",
          dob: formattedDob,
          phone: data.phone || "",
          email: data.email || "",
          address: data.address || "",
        });
        
        if (data.profile_image_url) {
          setProfileImage(data.profile_image_url);
        }
        
      } catch (err) {
        console.error("Error fetching profile:", err);
        setMessage({ type: "error", text: "Could not load profile." });
      }
    };

    fetchProfile();
  }, []); // Empty array means run once on load

  // Handle input change (Unchanged - this works for <select> too)
  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile({ ...profile, [name]: value });
  };

  // Handle image upload preview (Unchanged)
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfileImage(URL.createObjectURL(file));
      // TODO: You'll need a separate API endpoint to upload the actual file
    }
  };

  // --- Handle form submit (Unchanged - this works perfectly) ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null); 
    
    const userId = localStorage.getItem("userId");
    if (!userId) {
      setMessage({ type: "error", text: "You must be logged in." });
      return;
    }

    // The `profile.country` from the state will be the selected dropdown value
    const profileData = {
      fullName: profile.fullName,
      country: profile.country,
      gender: profile.gender,
      dob: profile.dob,
      phone: profile.phone,
      email: profile.email,
      address: profile.address,
    };

    try {
      await updateUserProfile(userId, profileData);
      setMessage({ type: "success", text: "Profile updated successfully!" });
    } catch (err) {
      console.error("Error updating profile:", err);
      setMessage({ type: "error", text: "Error updating profile." });
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md p-6">
        <h2 className="text-2xl font-semibold text-gray-800 text-center">
          Profile Settings
        </h2>
        <p className="text-gray-500 text-center mb-6">
          Your health privacy matters. Control and own your data here.
        </p>

        {/* --- Show success/error messages (Unchanged) --- */}
        {message && (
          <div className={`p-3 rounded-lg mb-4 text-center ${
            message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {message.text}
          </div>
        )}

        {/* Profile Image (Unchanged) */}
        <div className="flex flex-col items-center mb-6">
          <div className="relative w-24 h-24">
            <img
              src={
                profileImage ||
                "https://cdn-icons-png.flaticon.com/512/847/847969.png"
              }
              alt="Profile"
              className="w-full h-full object-cover rounded-full border-4 border-blue-100"
            />
            <label
              htmlFor="upload"
              className="absolute bottom-0 right-0 bg-blue-500 text-white text-sm rounded-full p-1 cursor-pointer"
            >
              +
            </label>
            <input
              type="file"
              id="upload"
              className="hidden"
              accept="image/*"
              onChange={handleImageUpload}
            />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name (Unchanged) */}
          <div>
            <label className="text-gray-600 text-sm font-medium">Full Name</label>
            <div className="flex items-center border rounded-xl p-2 mt-1">
              <FaUser className="text-gray-400 mr-2" />
              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name..."
                value={profile.fullName}
                onChange={handleChange}
                className="w-full outline-none text-gray-700"
              />
            </div>
          </div>

          {/* ✨ COUNTRY (CHANGED TO DROPDOWN) ✨ */}
          <div>
            <label className="text-gray-600 text-sm font-medium">
              Country/Nationality
            </label>
            {/* Styled just like the 'Gender' dropdown for consistency */}
            <select
              name="country"
              value={profile.country}
              onChange={handleChange}
              className="w-full border rounded-xl p-2 mt-1 text-gray-700 outline-none bg-white"
            >
              {countries.map((countryName) => (
                <option key={countryName} value={countryName}>
                  {countryName}
                </option>
              ))}
            </select>
          </div>

          {/* Gender (Unchanged) */}
          <div>
            <label className="text-gray-600 text-sm font-medium">Gender</label>
            <select
              name="gender"
              value={profile.gender}
              onChange={handleChange}
              className="w-full border rounded-xl p-2 mt-1 text-gray-700 outline-none"
            >
              <option>Female</option>
              <option>Male</option>
              <option>Other</option>
            </select>
          </div>

          {/* DOB (Unchanged) */}
          <div>
            <label className="text-gray-600 text-sm font-medium">
              Date of Birth
            </label>
            <div className="flex items-center border rounded-xl p-2 mt-1">
              <FaCalendarAlt className="text-gray-400 mr-2" />
              <input
                type="date"
                name="dob"
                value={profile.dob}
                onChange={handleChange}
                className="w-full outline-none text-gray-700"
              />
            </div>
          </div>

          {/* Phone (Unchanged) */}
          <div>
            <label className="text-gray-600 text-sm font-medium">Phone Number</label>
            <div className="flex items-center border rounded-xl p-2 mt-1">
              <img
                src="https://flagcdn.com/w20/in.png" // Static
                alt="Flag"
                className="w-5 h-4 mr-2"
              />
              <FaPhoneAlt className="text-gray-400 mr-2" />
              <input
                type="text"
                name="phone"
                placeholder="+91 (000) 000-0000"
                value={profile.phone}
                onChange={handleChange}
                className="w-full outline-none text-gray-700"
              />
            </div>
          </div>

          {/* Email (Unchanged) */}
          <div>
            <label className="text-gray-600 text-sm font-medium">Email Address</label>
            <div className="flex items-center border rounded-xl p-2 mt-1">
              <FaEnvelope className="text-gray-400 mr-2" />
              <input
                type="email"
                name="email"
                placeholder="example@gmail.com"
                value={profile.email}
                onChange={handleChange}
                className="w-full outline-none text-gray-700"
              />
            </div>
          </div>

          {/* Address (Unchanged) */}
          <div>
            <label className="text-gray-600 text-sm font-medium">Address</label>
            <div className="flex items-center border rounded-xl p-2 mt-1">
              <FaMapMarkerAlt className="text-gray-400 mr-2" />
              <textarea
                name="address"
                placeholder="Enter your address..."
                rows="2"
                value={profile.address}
                onChange={handleChange}
                className="w-full outline-none text-gray-700 resize-none"
              />
            </div>
          </div>

          {/* Submit Button (Unchanged) */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-medium mt-3 transition-all"
          >
            Update Profile ✓
          </button>
        </form>

        {/* Footer (Unchanged) */}
        <p className="text-center text-gray-400 text-xs mt-4 flex items-center justify-center">
          <FaLock className="mr-1" /> Your profile information is safe with us and we
          don’t share data to anyone.
        </p>
      </div>
    </div>
  );
};

export default ProfileSettings;