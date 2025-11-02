import React from "react";
import { useNavigate } from "react-router-dom";
import passcodeImage from "../../assets/passcodeImg.jpg"
const PasscodeProtection = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-50">
      <img
        src={passcodeImage}
        alt="Passcode Protection"
        className="w-60 h-60 max-w-full object-contain"
      />

      <h1 className="text-2xl font-bold text-gray-900 mt-6">
        Passcode Protection
      </h1>
      <p className="text-gray-500 text-center mt-2 max-w-sm">
        Add an extra layer of security with passcode protection.
      </p>

      <button
        onClick={() => navigate("/set-passcode")}
        className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl text-lg font-semibold transition w-full sm:w-auto"
      >
        Set Up Passcode →
      </button>
    </div>
  );
};

export default PasscodeProtection;
