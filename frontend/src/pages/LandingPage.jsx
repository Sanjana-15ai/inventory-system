import React from 'react';
import { Link } from 'react-router-dom';

const features = [
  {
    title: 'Real-time Inventory Tracking',
    description: 'Monitor product quantity, value, and movement from a single dashboard.',
    image:
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Simple Team Workflow',
    description: 'Easily add, edit, and maintain inventory data with a clean and fast interface.',
    image:
      'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Insightful Stock Overview',
    description: 'Understand stock health with quick summary cards and inventory value metrics.',
    image:
      'https://images.unsplash.com/photo-1586880244406-556ebe35f282?auto=format&fit=crop&w=900&q=80',
  },
];

function LandingPage({ user }) {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-900 text-white">
      <section className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-4 py-10 md:px-8">
        <nav className="flex items-center justify-between rounded-2xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-md">
          <p className="text-lg font-bold">InventoryFlow</p>
          <div className="flex items-center gap-3">
            {user ? (
              <Link className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold hover:bg-emerald-600" to="/dashboard">
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link className="rounded-lg border border-white/30 px-4 py-2 text-sm hover:bg-white/10" to="/login">
                  Login
                </Link>
                <Link className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold hover:bg-indigo-600" to="/signup">
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </nav>

        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
              Modern Inventory Management for Smart Teams
            </h1>
            <p className="mt-4 max-w-xl text-lg text-slate-200">
              Organize products, track quantities, and keep your stock operations efficient with a clean,
              powerful dashboard experience.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link className="rounded-xl bg-indigo-500 px-6 py-3 font-semibold hover:bg-indigo-600" to={user ? '/dashboard' : '/signup'}>
                Get Started
              </Link>
              {!user && (
                <Link className="rounded-xl border border-white/30 px-6 py-3 font-semibold hover:bg-white/10" to="/login">
                  Already have an account?
                </Link>
              )}
            </div>
          </div>
          <img
            alt="Warehouse shelves"
            className="h-80 w-full rounded-3xl object-cover shadow-2xl ring-1 ring-white/20"
            src="https://images.unsplash.com/photo-1554494583-c4e164fc66b5?auto=format&fit=crop&w=1200&q=80"
          />
        </div>

        <section className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <article className="overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md" key={feature.title}>
              <img alt={feature.title} className="h-44 w-full object-cover" src={feature.image} />
              <div className="p-4">
                <h2 className="text-lg font-semibold">{feature.title}</h2>
                <p className="mt-2 text-sm text-slate-200">{feature.description}</p>
              </div>
            </article>
          ))}
        </section>
      </section>
    </main>
  );
}

export default LandingPage;