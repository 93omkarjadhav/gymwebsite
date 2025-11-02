// src/App.jsx
// import Sidebar from "./components/SideBar";
import SettingsPage from "./pages/SettingPage";
import Dashboard from "./pages/Dashboard";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Streak from "./pages/Streak";
import SecuritySettings from "./pages/Securitypage.jsx";
import NotificationSettingPage from "./pages/NotificationSettingPage.jsx";
import PasscodeProtection from "./pages/security/PasscodeProtection.jsx";
import SetPasscode from "./pages/security/Setpasscode.jsx";
import Setpassword from "./pages/ChangePassword.jsx"
import ProfileSettings from "./pages/ProfileSettings.jsx";
import FeedbackPage from "./pages/Feedback.jsx"
import Login from "./pages/Login.jsx"; // ✨ IMPORT THE NEW LOGIN PAGE
function App() {
  return (
    <div>
      
      <Router>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login />} /> {/* ✨ NEW LOGIN ROUTE */}
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/settings/streak" element={<Streak />} />
          <Route path="/security-settings" element={<SecuritySettings />} />
          <Route path="/notification-settings" element={<NotificationSettingPage />} />
          <Route path="/passcode-protection" element={<PasscodeProtection />} />
          <Route path="/set-passcode" element={<SetPasscode />} />
          <Route path="/change-password" element={<Setpassword />} />
          <Route path="/profile-settings" element={<ProfileSettings />} />
          <Route path="/feedback" element={<FeedbackPage />} />
        </Routes>
      </Router>
    </div>

  );
}

export default App;
