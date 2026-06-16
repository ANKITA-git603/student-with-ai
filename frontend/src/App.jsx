import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Marketplace from './pages/Marketplace';
import Login from './pages/Auth/Login';

// MVP Placeholders
import StudentDashboard from './pages/Student/StudentDashboard';
import CodingPlatform from './pages/Programming/CodingPlatform';
import CommunityHub from './pages/Community/CommunityHub';
import ERPDashboard from './pages/Institution/ERPDashboard';
import ResumeBuilder from './pages/Tools/ResumeBuilder';
import ServicesPage from './pages/Services/ServicesPage';
import DoubtSolver from './pages/Tools/DoubtSolver';
import CareerGuidance from './pages/Student/CareerGuidance';
import TeacherDashboard from './pages/Institution/TeacherDashboard';
import ProductivityHub from './pages/Tools/ProductivityHub';
import InterviewAssistant from './pages/Tools/InterviewAssistant';
import NotesGenerator from './pages/Tools/NotesGenerator';
import ParentDashboard from './pages/Institution/ParentDashboard';
import GovDashboard from './pages/Institution/GovDashboard';
import ShopkeeperDashboard from './pages/Shopkeeper/ShopkeeperDashboard';
import SchoolDashboard from './pages/Institution/SchoolDashboard';
import HODDashboard from './pages/Institution/HODDashboard';
import Wishlist from './pages/Student/Wishlist';
import Cart from './pages/Student/Cart';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/marketplace" element={<Marketplace />} />
        
        {/* MVP Features */}
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/coding" element={<CodingPlatform />} />
        <Route path="/community" element={<CommunityHub />} />
        <Route path="/erp" element={<ERPDashboard />} />
        <Route path="/resume" element={<ResumeBuilder />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/doubt-solver" element={<DoubtSolver />} />
        <Route path="/career" element={<CareerGuidance />} />
        <Route path="/teacher" element={<TeacherDashboard />} />
        <Route path="/focus" element={<ProductivityHub />} />
        <Route path="/interview" element={<InterviewAssistant />} />
        <Route path="/notes" element={<NotesGenerator />} />
        <Route path="/parent" element={<ParentDashboard />} />
        <Route path="/gov" element={<GovDashboard />} />
        <Route path="/hod" element={<HODDashboard />} />
        <Route path="/shopkeeper" element={<ShopkeeperDashboard />} />
        <Route path="/school" element={<SchoolDashboard />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </Router>
  );
}

export default App;
