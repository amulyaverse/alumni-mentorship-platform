import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Mentors from './pages/Mentors';
import Forum from './pages/Forum';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="mentors" element={<Mentors />} />
        <Route path="forum" element={<Forum />} />
      </Route>
    </Routes>
  );
}

export default App;
