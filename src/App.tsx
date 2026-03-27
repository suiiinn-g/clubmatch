import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Home } from './pages/Home';
import { Login } from './pages/student/Login';
import { Auth } from './pages/student/Auth';
import { Quiz } from './pages/student/Quiz';
import { Dashboard } from './pages/student/Dashboard';
import { Square } from './pages/student/Square';
import { ClubDetail } from './pages/student/ClubDetail';
import { Apply } from './pages/student/Apply';
import { MyApplications } from './pages/student/MyApplications';
import { Messages } from './pages/student/Messages';
import { StudentProfile } from './pages/student/StudentProfile';
import { Profile } from './pages/club/Profile';
import { Candidates } from './pages/club/Candidates';
import { Interview } from './pages/club/Interview';
import { ClubAudit } from './pages/admin/ClubAudit';
import { Rules } from './pages/admin/Rules';
import { Dashboard as AdminDashboard } from './pages/admin/Dashboard';
import { StudentLayout } from './components/Layout/StudentLayout';
import { ClubLayout } from './components/Layout/ClubLayout';
import { AdminLayout } from './components/Layout/AdminLayout';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Root */}
        <Route path="/" element={<Home />} />

        {/* Student routes */}
        <Route path="/student" element={<Navigate to="/student/login" replace />} />
        <Route path="/student/login" element={<Login />} />
        <Route path="/student/auth" element={<Auth />} />
        <Route path="/student/quiz" element={<Quiz />} />

        <Route element={<StudentLayout />}>
          <Route path="/student/dashboard" element={<Dashboard />} />
          <Route path="/student/square" element={<Square />} />
          <Route path="/student/club/:clubId" element={<ClubDetail />} />
          <Route path="/student/apply/:clubId" element={<Apply />} />
          <Route path="/student/my-applications" element={<MyApplications />} />
          <Route path="/student/messages" element={<Messages />} />
          <Route path="/student/profile" element={<StudentProfile />} />
        </Route>

        {/* Club routes */}
        <Route path="/club" element={<Navigate to="/club/candidates" replace />} />
        <Route element={<ClubLayout />}>
          <Route path="/club/profile" element={<Profile />} />
          <Route path="/club/candidates" element={<Candidates />} />
          <Route path="/club/interview" element={<Interview />} />
        </Route>

        {/* Admin routes */}
        <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
        <Route element={<AdminLayout />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/audit" element={<ClubAudit />} />
          <Route path="/admin/rules" element={<Rules />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
