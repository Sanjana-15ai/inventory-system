import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function SignupPage({ onSignup }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');

    if (!form.name.trim() || !form.email.trim() || !form.password.trim()) {
      setError('Please fill all required fields.');
      return;
    }

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    onSignup({ name: form.name, email: form.email });
    navigate('/dashboard');
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-100 via-sky-100 to-cyan-100 px-4 py-10">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2">
        <section className="order-2 p-8 md:order-1 md:p-10">
          <h1 className="text-3xl font-bold text-slate-800">Create Account</h1>
          <p className="mt-2 text-slate-600">Get started with your inventory workspace in seconds.</p>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="name">
                Full Name
              </label>
              <input
                className="input-field"
                id="name"
                onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
                placeholder="e.g. Rahul Sharma"
                type="text"
                value={form.name}
              />
            </div>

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
                placeholder="Minimum 6 characters"
                type="password"
                value={form.password}
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="confirmPassword">
                Confirm Password
              </label>
              <input
                className="input-field"
                id="confirmPassword"
                onChange={(event) => setForm((prev) => ({ ...prev, confirmPassword: event.target.value }))}
                placeholder="Retype password"
                type="password"
                value={form.confirmPassword}
              />
            </div>

            {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

            <button className="btn-primary w-full" type="submit">
              Create Account
            </button>
          </form>

          <p className="mt-5 text-sm text-slate-600">
            Already registered?{' '}
            <Link className="font-semibold text-indigo-600 hover:text-indigo-700" to="/login">
              Login
            </Link>
          </p>
        </section>

        <img
          alt="Warehouse worker using tablet"
          className="order-1 h-60 w-full object-cover md:order-2 md:h-full"
          src="https://images.unsplash.com/photo-1565799557186-1abf3f55f8d4?auto=format&fit=crop&w=1200&q=80"
        />
      </div>
    </main>
  );
}

export default SignupPage;