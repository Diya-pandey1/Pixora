import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import Interests from './pages/Interests';
import Search from './pages/Search';
import Profile from './pages/Profile';
import PinDetail from './pages/PinDetail';
import CreatePin from './pages/CreatePin';
import Layout from './components/Layout';
import { hasCompletedOnboarding } from './utils/onboarding';

const hasActiveSession = () => sessionStorage.getItem('pixoraSession') === 'true';

const getStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem('user') || '{}');
  } catch {
    return {};
  }
};

const OnboardingRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  const user = getStoredUser();

  if (!token || !hasActiveSession()) {
    return <Navigate to="/login" />;
  }

  if (hasCompletedOnboarding(user)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

const AppShellRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  const user = getStoredUser();

  if (!token || !hasActiveSession()) {
    return <Navigate to="/login" />;
  }

  if (!hasCompletedOnboarding(user)) {
    return <Navigate to="/interests" replace />;
  }

  return children;
};

export default function App() {
  const token = localStorage.getItem('token');
  const user = getStoredUser();
  const defaultRoute = token && hasActiveSession()
    ? (hasCompletedOnboarding(user) ? '/' : '/interests')
    : '/login';

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/interests"
          element={
            <OnboardingRoute>
              <Interests />
            </OnboardingRoute>
          }
        />
        <Route path="/" element={
          <AppShellRoute><Layout /></AppShellRoute>
        }>
          <Route index element={<Home />} />
          <Route path="search" element={<Search />} /> 
          <Route path="profile/:id" element={<Profile />} />
          <Route path="pin/:id" element={<PinDetail />} />
          <Route path="create" element={<CreatePin />} />
        </Route>
        <Route path="*" element={<Navigate to={defaultRoute} replace />} />
      </Routes>
    </Router>
  );
}
