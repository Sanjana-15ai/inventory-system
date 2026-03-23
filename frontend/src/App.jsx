import React, { useMemo, useState } from 'react';
import { Link, Navigate, Route, Routes } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import InventoryPage from './pages/InventoryPage';

function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    const storedUser = localStorage.getItem('inventory-user');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const authActions = useMemo(
    () => ({
      login: (payload) => {
        localStorage.setItem('inventory-user', JSON.stringify(payload));
        setCurrentUser(payload);
      },
      logout: () => {
        localStorage.removeItem('inventory-user');
        setCurrentUser(null);
      },
      signup: (payload) => {
        localStorage.setItem('inventory-user', JSON.stringify(payload));
        setCurrentUser(payload);
      },
    }),
    [],
  );

  return (
    <Routes>
      <Route element={<LandingPage user={currentUser} />} path="/" />
      <Route
        element={
          currentUser ? <Navigate replace to="/dashboard" /> : <LoginPage onLogin={authActions.login} />
        }
        path="/login"
      />
      <Route
        element={
          currentUser ? <Navigate replace to="/dashboard" /> : <SignupPage onSignup={authActions.signup} />
        }
        path="/signup"
      />
      <Route
        element={
          currentUser ? (
            <InventoryPage currentUser={currentUser} onLogout={authActions.logout} />
          ) : (
            <Navigate replace to="/login" />
          )
        }
        path="/dashboard"
      />
      <Route
        element={
          <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
            <div className="glass max-w-md p-8 text-center">
              <h1 className="text-2xl font-bold text-slate-800">Page Not Found</h1>
              <p className="mt-2 text-slate-600">The page you are looking for does not exist.</p>
              <Link className="btn-primary mt-6 inline-block" to="/">
                Go Home
              </Link>
            </div>
          </main>
        }
        path="*"
      />
    </Routes>
  );
}

export default App;