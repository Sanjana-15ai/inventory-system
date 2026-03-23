import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function LoginPage({ onLogin }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');

    if (!form.email.trim() || !form.password.trim()) {
      setError('Please enter email and password.');
      return;
    }

    onLogin({ name: form.email.split('@')[0], email: form.email });
    navigate('/dashboard');
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-100 to-indigo-200 px-4 py-10">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2">
        <img
          alt="Inventory boxes"
          className="h-60 w-full object-cover md:h-full"
          src="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1200&q=80"
        />

        <section className="p-8 md:p-10">
          <h1 className="text-3xl font-bold text-slate-800">Welcome Back</h1>
          <p className="mt-2 text-slate-600">Sign in to manage your inventory efficiently.</p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="email">
                Email
              </label>
              <input
                className="input-field"
                id="email"
                onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
                placeholder="you@example.com"
                type="email"
                value={form.email}
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="password">
                Password
              </label>
              <input
                className="input-field"
                id="password"
                onChange={(event) => setForm((prev) => ({ ...prev, password: event.target.value }))}
                placeholder="••••••••"
                type="password"
                value={form.password}
              />
            </div>

            {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

            <button className="btn-primary w-full" type="submit">
              Login
            </button>
          </form>

          <p className="mt-5 text-sm text-slate-600">
            Don&apos;t have an account?{' '}
            <Link className="font-semibold text-indigo-600 hover:text-indigo-700" to="/signup">
              Create one
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}

export default LoginPage;