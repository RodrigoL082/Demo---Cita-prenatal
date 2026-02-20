import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { WelcomePage } from './pages/WelcomePage';
import { SchedulePage } from './pages/SchedulePage';
import { AvailabilityPage } from './pages/AvailabilityPage';
import { ConfirmationPage } from './pages/ConfirmationPage';
import { SuccessPage } from './pages/SuccessPage';

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100 flex justify-center">
        <div className="w-full max-w-md bg-white shadow-2xl overflow-hidden min-h-screen">
          <Routes>
            <Route path="/" element={<WelcomePage />} />
            <Route path="/schedule" element={<SchedulePage />} />
            <Route path="/availability" element={<AvailabilityPage />} />
            <Route path="/confirmation" element={<ConfirmationPage />} />
            <Route path="/success" element={<SuccessPage />} />
            <Route path="/my-appointments" element={<WelcomePage />} /> {/* Placeholder for now */}
          </Routes>
        </div>
      </div>
    </Router>
  );
}
