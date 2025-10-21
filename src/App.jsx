import { Routes, Route, Navigate } from 'react-router-dom';
import PatientDashboard from './pages/PatientDashboard';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<PatientDashboard />} />
    </Routes>
  );
}

export default App;
