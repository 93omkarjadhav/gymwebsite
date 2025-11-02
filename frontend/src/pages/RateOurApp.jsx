import { useState } from "react";
import { FaStar } from "react-icons/fa";

export default function RateOurApp() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(null);
  const [feedback, setFeedback] = useState("");

  const handleSubmit = () => {
    if (rating === 0 || feedback.trim() === "") {
      alert("Please give a rating and write feedback.");
      return;
    }
    alert(`Thanks for your ${rating}-star feedback!`);
    setRating(0);
    setFeedback("");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4">
      {/* Header */}
      <div className="w-full max-w-md bg-white rounded-2xl shadow p-6 text-center">
        {/* Illustration */}
        <img
          src="/images/rate-illustration.png" // replace with your actual image path
          alt="Rate our app"
          className="w-40 mx-auto mb-4"
        />

        {/* Title */}
        <h1 className="text-2xl font-bold text-gray-800 mb-1">Rate Our App</h1>
        <p className="text-gray-500 mb-5">
          Like the app? Then rate our app.
        </p>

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
                onClick={() => setRating(current)}
                onMouseEnter={() => setHover(current)}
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
        ></textarea>
        <p className="text-right text-gray-400 text-sm mt-1">
          {feedback.length}/300
        </p>

        {/* Buttons */}
        <div className="flex flex-col gap-3 mt-4">
          <button
            onClick={handleSubmit}
            className="bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition"
          >
            Submit Feedback →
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
