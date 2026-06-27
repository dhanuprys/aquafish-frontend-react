import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/public/Landing';
import Login from './pages/public/Login';
import Register from './pages/public/Register';
import PublicDocs from './pages/public/PublicDocs';
import Layout from './pages/app/Layout';
import Dashboard from './pages/app/Dashboard';
import Pools from './pages/app/Pools';
import PoolDetail from './pages/app/PoolDetail';
import Labs from './pages/app/Labs';
import LabDetail from './pages/app/LabDetail';
import Users from './pages/app/Users';
import Roles from './pages/app/Roles';
import ApiKeys from './pages/app/ApiKeys';
import Profile from './pages/app/Profile';
import { useEffect } from 'react';
import { useAuthStore } from './store/useAuthStore';
import { authService } from './services/authService';

function App() {
  const { token, setAuth, logout } = useAuthStore();

  // Validate session on load
  useEffect(() => {
    if (token) {
      authService.getMe()
        .then(res => {
          setAuth(token, {
            ...res.user,
            roles: res.roles,
            permissions: res.permissions
          });
        })
        .catch(() => {
          // If token is invalid (401), interceptor will handle redirect
          // but we can also just clear state here to be safe
          logout();
        });
    }
  }, [token]);
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/public-access" element={<PublicDocs />} />

        {/* Protected App Routes */}
        <Route path="/app" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="labs" element={<Labs />} />
          <Route path="labs/:id" element={<LabDetail />} />
          <Route path="users" element={<Users />} />
          <Route path="roles" element={<Roles />} />
          <Route path="api-keys" element={<ApiKeys />} />
          <Route path="profile" element={<Profile />} />
          <Route path="pools" element={<Pools />} />
          <Route path="pools/:id" element={<PoolDetail />} />
        </Route>

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
