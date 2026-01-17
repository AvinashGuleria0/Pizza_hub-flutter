import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { MentorDashboard } from './pages/MentorDashboard';
import { MentorSession } from './pages/MentorSession';
import { StudentLogin } from './pages/StudentLogin';
import { StudentRoom } from './pages/StudentRoom';
import { SessionReport } from './pages/SessionReport';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/mentor/dashboard" element={<MentorDashboard />} />
        <Route path="/mentor/session/:sessionId" element={<MentorSession />} />
        <Route path="/mentor/report/:sessionId" element={<SessionReport />} />
        <Route path="/student" element={<StudentLogin />} />
        <Route path="/student/room/:sessionId" element={<StudentRoom />} />
      </Routes>
    </Router>
  );
}

export default App;
