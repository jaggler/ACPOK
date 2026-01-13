import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Registration from './pages/Registration';
import MemberStatus from './pages/MemberStatus';
import FAQs from './pages/FAQs';
import Documents from './pages/Documents';
import Events from './pages/Events';
import Login from './pages/Login'; 
import Profile from './pages/Profile'; 
import AuthCallback from './pages/auth/callback'; 
import { supabase } from './supabase';
import StatusVerify from './pages/status-verify';

function TestConnection() {
  useEffect(() => {
    const testConnection = async () => {
      const { data, error } = await supabase
        .from('members')
        .select('count');
      
      if (error) {
        console.error('Supabase connection error:', error);
      } else {
        console.log('Supabase connected successfully:', data);
      }
    };
    
    testConnection();
  }, []);
  
  return null;
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
        <main className="pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            
            {/* 🛑 ROUTES TEMPORARILY DISABLED FOR MAINTENANCE/UPDATES 🛑 */}
            {/* The following pages are disabled until registration and status verification logic is finalized. */}
            {/* <Route path="/registration" element={<Registration />} /> */}
            {/* <Route path="/member-status" element={<MemberStatus />} /> */}
            {/* <Route path="/status-verify" element={<StatusVerify />} /> */}
            
            <Route path="/faqs" element={<FAQs />} />
            <Route path="/documents" element={<Documents />} />
            <Route path="/events" element={<Events />} />
            <Route path="/login" element={<Login />} /> 
            <Route path="/profile" element={<Profile />} /> 
            <Route path="/auth/callback" element={<AuthCallback />} />
            
            {/* This route is kept active if it's necessary for internal logic, otherwise, uncomment the line above */}
            {/* <Route path="/status-verify" element={<StatusVerify />} /> */} 
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;