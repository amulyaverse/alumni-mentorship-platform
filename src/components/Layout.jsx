import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Users, MessageSquare, BookOpen } from 'lucide-react';

const Layout = () => {
  return (
    <div className="app-container">
      <nav className="sidebar">
        <div className="flex items-center gap-3 mb-6" style={{ padding: '0 12px' }}>
          <div className="glass-panel flex items-center justify-center" style={{ width: 40, height: 40, borderRadius: '10px' }}>
            <BookOpen size={24} className="text-gradient" />
          </div>
          <h2 className="text-gradient font-bold" style={{ fontSize: '20px' }}>AlumMentor</h2>
        </div>
        
        <div className="flex" style={{ flexDirection: 'column', gap: '8px' }}>
          <NavLink to="/" className={({ isActive }) => `btn ${isActive ? 'btn-primary' : 'btn-outline'}`} style={{ justifyContent: 'flex-start', padding: '12px 16px' }}>
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/mentors" className={({ isActive }) => `btn ${isActive ? 'btn-primary' : 'btn-outline'}`} style={{ justifyContent: 'flex-start', padding: '12px 16px' }}>
            <Users size={20} />
            <span>Mentors</span>
          </NavLink>
          <NavLink to="/forum" className={({ isActive }) => `btn ${isActive ? 'btn-primary' : 'btn-outline'}`} style={{ justifyContent: 'flex-start', padding: '12px 16px' }}>
            <MessageSquare size={20} />
            <span>Forum</span>
          </NavLink>
        </div>

        <div style={{ marginTop: 'auto', padding: '20px 12px', textAlign: 'center' }}>
          <p className="text-xs">Logged in as <strong>Student</strong></p>
        </div>
      </nav>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
