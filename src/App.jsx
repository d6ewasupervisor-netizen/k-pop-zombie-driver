import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Welcome from './components/Welcome';
import Garage from './components/Garage';
import Drive from './components/Drive';
import Victory from './components/Victory';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <Router basename="/kpop-zombie-driver-ed">
      <div className="App">
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/garage" element={<Garage />} />
          <Route path="/drive" element={<Drive />} />
          <Route path="/victory" element={<Victory />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
