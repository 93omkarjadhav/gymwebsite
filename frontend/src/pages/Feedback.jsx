// import { useState } from "react";
// import { FaStar } from "react-icons/fa";

// export default function FeedbackPage() {
//   const [rating, setRating] = useState(0);
//   const [hover, setHover] = useState(null);
//   const [feedback, setFeedback] = useState("");

//   const handleSubmit = () => {
//     if (rating === 0 || feedback.trim() === "") {
//       alert("Please give a rating and write feedback.");
//       return;
//     }
//     alert(`Thanks for your ${rating}-star feedback!`);
//     setRating(0);
//     setFeedback("");
//   };

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
//       {/* Header */}
//       <div className="w-full max-w-md bg-white rounded-2xl shadow p-6 text-center">
//         {/* Illustration */}
//         <img
//           src="/images/rate-illustration.png" // replace with your actual image path
//           alt="Rate our app"
//           className="w-40 mx-auto mb-4"
//         />

//         {/* Title */}
//         <h1 className="text-2xl font-bold text-gray-800 mb-1">Rate Our App</h1>
//         <p className="text-gray-500 mb-5">
//           Like the app? Then rate our app.
//         </p>

//         {/* Star Rating */}
//         <div className="flex justify-center mb-6">
//           {[...Array(5)].map((_, index) => {
//             const current = index + 1;
//             return (
//               <FaStar
//                 key={index}
//                 size={30}
//                 className={`cursor-pointer transition-transform duration-200 ${
//                   current <= (hover || rating)
//                     ? "text-yellow-400 scale-110"
//                     : "text-gray-300"
//                 }`}
//                 onClick={() => setRating(current)}
//                 onMouseEnter={() => setHover(current)}
//                 onMouseLeave={() => setHover(null)}
//               />
//             );
//           })}
//         </div>

//         {/* Feedback Textarea */}
//         <textarea
//           maxLength="300"
//           rows="4"
//           value={feedback}
//           onChange={(e) => setFeedback(e.target.value)}
//           placeholder="Enter your main text here..."
//           className="w-full border border-gray-300 rounded-xl p-3 text-gray-700 focus:ring-2 focus:ring-blue-400 outline-none"
//         ></textarea>
//         <p className="text-right text-gray-400 text-sm mt-1">
//           {feedback.length}/300
//         </p>

//         {/* Buttons */}
//         <div className="flex flex-col gap-3 mt-4">
//           <button
//             onClick={handleSubmit}
//             className="bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition"
//           >
//             Submit Feedback →
//           </button>

//           <button
//             onClick={() => alert("Share feature coming soon!")}
//             className="bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition flex items-center justify-center gap-2"
//           >
//             <span>🔗</span> Share App
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// src/pages/Feedback.jsx
import { useState } from "react";
import { FaStar } from "react-icons/fa";
import { submitFeedback } from "../api/api"; // Import API function
import { useNavigate } from "react-router-dom"; // Import for navigation

export default function FeedbackPage() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const navigate = useNavigate();

  // --- UPDATED: Handle form submit ---
  const handleSubmit = async () => {
    if (rating === 0 || feedback.trim() === "") {
      setMessage({ type: "error", text: "Please give a rating and write feedback." });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      await submitFeedback({ rating, feedback });
      setMessage({ type: "success", text: "Thanks for your feedback!" });

      // Reset form and go back after 2 seconds
      setRating(0);
      setFeedback("");
      setTimeout(() => navigate("/settings"), 2000);

    } catch (err) {
      console.error("Error submitting feedback:", err);
      setMessage({ type: "error", text: "Could not submit feedback." });
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow p-6 text-center">
        <img
          src="/images/rate-illustration.png" // replace with your actual image path
          alt="Rate our app"
          className="w-40 mx-auto mb-4"
        />

        <h1 className="text-2xl font-bold text-gray-800 mb-1">Rate Our App</h1>
        <p className="text-gray-500 mb-5">
          Like the app? Then rate our app.
        </p>

        {/* --- NEW: Show success/error messages --- */}
        {message && (
          <div className={`p-3 rounded-lg mb-4 text-center ${
            message.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
          }`}>
            {message.text}
          </div>
        )}

        {/* Star Rating */}
        <div className="flex justify-center mb-6">
          {[...Array(5)].map((_, index) => {
            const current = index + 1;
            return (
              <FaStar
                key={index}
                size={30}
                className={`cursor-pointer transition-transform duration-200 ${
                  current <= (hover || rating)
                    ? "text-yellow-400 scale-110"
                    : "text-gray-300"
                }`}
                onClick={() => !loading && setRating(current)}
                onMouseEnter={() => !loading && setHover(current)}
                onMouseLeave={() => setHover(null)}
              />
            );
          })}
        </div>

        {/* Feedback Textarea */}
        <textarea
          maxLength="300"
          rows="4"
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="Enter your main text here..."
          className="w-full border border-gray-300 rounded-xl p-3 text-gray-700 focus:ring-2 focus:ring-blue-400 outline-none"
          disabled={loading}
        ></textarea>
        <p className="text-right text-gray-400 text-sm mt-1">
          {feedback.length}/300
        </p>

        {/* Buttons */}
        <div className="flex flex-col gap-3 mt-4">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition disabled:bg-gray-400"
          >
            {loading ? "Submitting..." : "Submit Feedback →"}
          </button>

          <button
            onClick={() => alert("Share feature coming soon!")}
            className="bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition flex items-center justify-center gap-2"
          >
            <span>🔗</span> Share App
          </button>
        </div>
      </div>
    </div>
  );
}