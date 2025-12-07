import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import ClinicianNotes from './pages/ClinicianNotes';
import CodingQueue from './pages/CodingQueue';
import Claims from './pages/Claims';
import Analytics from './pages/Analytics';
import Settings from './pages/Settings';

import UserManagement from './pages/UserManagement';

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/patients" element={<Patients />} />
          <Route path="/clinician" element={<ClinicianNotes />} />
          <Route path="/coding" element={<CodingQueue />} />
          <Route path="/claims" element={<Claims />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/users" element={<UserManagement />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
