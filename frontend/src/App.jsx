import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './Layout';
import Welcome from './pages/Welcome';
import Login from './pages/Login';
import Home from './pages/Home';
import CourtDetails from './pages/CourtDetails';
import Dashboard from './pages/Dashboard';
import AddCourt from './pages/AddCourt';
import './styles/base.css';
import './styles/dashboard.css';
import './styles/court-details.css';
import './styles/admin-dashboard.css';
import './styles/add-court.css';

// Only owner and admin can open these pages
function OwnerOnly({ children }) {
  const role = localStorage.getItem('role');
  if (role === 'owner' || role === 'admin') return children;
  return <Navigate to="/login" />;
}

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/login" element={<Login />} />
        <Route path="/courts/:id" element={<CourtDetails />} />
        <Route path="/dashboard" element={<OwnerOnly><Dashboard /></OwnerOnly>} />
        <Route path="/add-court" element={<OwnerOnly><AddCourt /></OwnerOnly>} />
      </Routes>
    </Layout>
  );
}

export default App;
