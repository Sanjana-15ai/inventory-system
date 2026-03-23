import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const apiRoot = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '');
const API_BASE = `${apiRoot}/items`;

const initialForm = {
  name: '',
  description: '',
  quantity: 0,
  price: 0,
};

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(value || 0);

function InventoryPage({ currentUser, onLogout }) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [stockFilter, setStockFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    fetchItems();
  }, []);

  const totalQuantity = useMemo(
    () => items.reduce((total, item) => total + (item.quantity || 0), 0),
    [items],
  );

  const totalInventoryValue = useMemo(
    () => items.reduce((total, item) => total + (item.quantity || 0) * (item.price || 0), 0),
    [items],
  );

  const outOfStockCount = useMemo(
    () => items.filter((item) => (item.quantity || 0) === 0).length,
    [items],
  );

  const lowStockCount = useMemo(
    () => items.filter((item) => (item.quantity || 0) > 0 && (item.quantity || 0) <= 5).length,
    [items],
  );

  const filteredItems = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    let nextItems = items.filter((item) => {
      const quantity = item.quantity || 0;
      const matchesSearch =
        !normalizedSearch ||
        item.name?.toLowerCase().includes(normalizedSearch) ||
        item.description?.toLowerCase().includes(normalizedSearch);

      if (!matchesSearch) return false;

      if (stockFilter === 'out') return quantity === 0;
      if (stockFilter === 'low') return quantity > 0 && quantity <= 5;
      if (stockFilter === 'in') return quantity > 0;

      return true;
    });

    if (sortBy === 'quantityDesc') {
      nextItems = [...nextItems].sort((a, b) => (b.quantity || 0) - (a.quantity || 0));
    } else if (sortBy === 'valueDesc') {
      nextItems = [...nextItems].sort(
        (a, b) => (b.quantity || 0) * (b.price || 0) - (a.quantity || 0) * (a.price || 0),
      );
    } else {
      nextItems = [...nextItems].sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    }

    return nextItems;
  }, [items, searchTerm, stockFilter, sortBy]);

  const fetchItems = async () => {
    setLoading(true);
    setErrorMessage('');
    try {
      const response = await axios.get(API_BASE);
      setItems(response.data || []);
    } catch (error) {
      console.error('Error fetching items:', error);
      setErrorMessage('Unable to fetch inventory items. Please ensure backend is running on port 8081.');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  const validateForm = () => {
    if (!form.name.trim()) {
      setErrorMessage('Item name is required.');
      return false;
    }
    if (form.quantity < 0) {
      setErrorMessage('Quantity cannot be negative.');
      return false;
    }
    if (form.price < 0) {
      setErrorMessage('Price cannot be negative.');
      return false;
    }
    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    if (!validateForm()) return;

    setSubmitting(true);
    try {
      if (editingId) {
        await axios.put(`${API_BASE}/${editingId}`, form);
        setSuccessMessage('Item updated successfully.');
      } else {
        await axios.post(API_BASE, form);
        setSuccessMessage('Item added successfully.');
      }
      resetForm();
      await fetchItems();
    } catch (error) {
      console.error('Error saving item:', error);
      setErrorMessage('Unable to save item. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (item) => {
    setErrorMessage('');
    setSuccessMessage('');
    setEditingId(item.id);
    setForm({
      name: item.name || '',
      description: item.description || '',
      quantity: item.quantity || 0,
      price: item.price || 0,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    setErrorMessage('');
    setSuccessMessage('');

    const confirmed = window.confirm('Delete this item permanently?');
    if (!confirmed) return;

    try {
      await axios.delete(`${API_BASE}/${id}`);
      setSuccessMessage('Item deleted successfully.');
      await fetchItems();
    } catch (error) {
      console.error('Error deleting item:', error);
      setErrorMessage('Unable to delete item. Please try again.');
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-100 to-blue-100 px-4 py-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="glass overflow-hidden p-0">
          <div className="grid items-stretch md:grid-cols-5">
            <div className="p-6 md:col-span-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-3xl font-bold text-slate-800">Inventory Dashboard</h1>
                <button
                  className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-900"
                  onClick={onLogout}
                  type="button"
                >
                  Logout
                </button>
              </div>
              <p className="mt-2 text-slate-600">
                Welcome, <span className="font-semibold text-slate-800">{currentUser?.name || 'User'}</span>.
                Manage your stock in one place.
              </p>
              <Link className="mt-4 inline-block text-sm font-semibold text-blue-700 hover:text-blue-800" to="/">
                ← Back to Home
              </Link>
            </div>
            <img
              alt="Warehouse logistics"
              className="h-52 w-full object-cover md:col-span-2 md:h-full"
              src="https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1200&q=80"
            />
          </div>
        </header>

        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="glass p-4">
            <p className="text-sm text-slate-600">Total Items</p>
            <p className="mt-1 text-2xl font-bold text-slate-800">{items.length}</p>
          </div>
          <div className="glass p-4">
            <p className="text-sm text-slate-600">Total Quantity</p>
            <p className="mt-1 text-2xl font-bold text-slate-800">{totalQuantity}</p>
          </div>
          <div className="glass p-4">
            <p className="text-sm text-slate-600">Inventory Value</p>
            <p className="mt-1 text-2xl font-bold text-slate-800">{formatCurrency(totalInventoryValue)}</p>
          </div>
          <div className="glass p-4">
            <p className="text-sm text-slate-600">Low Stock (≤ 5)</p>
            <p className="mt-1 text-2xl font-bold text-amber-600">{lowStockCount}</p>
          </div>
          <div className="glass p-4">
            <p className="text-sm text-slate-600">Out of Stock</p>
            <p className="mt-1 text-2xl font-bold text-red-600">{outOfStockCount}</p>
          </div>
        </section>

        <section className="glass p-6">
          <h2 className="text-xl font-semibold text-slate-800">{editingId ? 'Edit Item' : 'Add New Item'}</h2>

          <form className="mt-4 grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
            <div className="md:col-span-1">
              <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="name">
                Name
              </label>
              <input
                id="name"
                className="input-field"
                type="text"
                placeholder="e.g. Laptop"
                value={form.name}
                onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
              />
            </div>

            <div className="md:col-span-1">
              <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="description">
                Description
              </label>
              <input
                id="description"
                className="input-field"
                type="text"
                placeholder="e.g. 16GB RAM, 512GB SSD"
                value={form.description}
                onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="quantity">
                Quantity
              </label>
              <input
                id="quantity"
                className="input-field"
                type="number"
                min="0"
                value={form.quantity}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    quantity: Number.parseInt(event.target.value, 10) || 0,
                  }))
                }
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="price">
                Price
              </label>
              <input
                id="price"
                className="input-field"
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    price: Number.parseFloat(event.target.value) || 0,
                  }))
                }
              />
            </div>

            <div className="md:col-span-2 flex flex-wrap gap-3 pt-2">
              <button className="btn-primary" disabled={submitting} type="submit">
                {submitting ? 'Saving...' : editingId ? 'Update Item' : 'Add Item'}
              </button>
              {editingId && (
                <button
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 font-medium text-slate-700 transition hover:bg-slate-50"
                  onClick={resetForm}
                  type="button"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          {errorMessage && (
            <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {errorMessage}
            </p>
          )}

          {successMessage && (
            <p className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
              {successMessage}
            </p>
          )}
        </section>

        <section className="glass p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-semibold text-slate-800">Inventory List</h2>
            <p className="text-sm text-slate-600">
              Showing <span className="font-semibold text-slate-800">{filteredItems.length}</span> of {items.length}
            </p>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <input
              className="input-field"
              type="text"
              placeholder="Search by name or description"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
            <select
              className="input-field"
              value={stockFilter}
              onChange={(event) => setStockFilter(event.target.value)}
            >
              <option value="all">All stock</option>
              <option value="in">In stock only</option>
              <option value="low">Low stock only (≤ 5)</option>
              <option value="out">Out of stock only</option>
            </select>
            <select
              className="input-field"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
            >
              <option value="name">Sort: Name (A-Z)</option>
              <option value="quantityDesc">Sort: Quantity (high-low)</option>
              <option value="valueDesc">Sort: Value (high-low)</option>
            </select>
          </div>

          {loading ? (
            <p className="mt-4 text-slate-600">Loading items...</p>
          ) : filteredItems.length === 0 ? (
            <p className="mt-4 rounded-lg border border-dashed border-slate-300 p-4 text-slate-600">
              No matching items found. Try adjusting search/filter or add new inventory items.
            </p>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="min-w-full overflow-hidden rounded-xl border border-slate-200 bg-white">
                <thead className="bg-slate-100 text-left text-sm text-slate-700">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Name</th>
                    <th className="px-4 py-3 font-semibold">Description</th>
                    <th className="px-4 py-3 font-semibold">Quantity</th>
                    <th className="px-4 py-3 font-semibold">Price</th>
                    <th className="px-4 py-3 font-semibold">Value</th>
                    <th className="px-4 py-3 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredItems.map((item) => (
                    <tr className="border-t border-slate-100 text-sm text-slate-700" key={item.id}>
                      <td className="px-4 py-3 font-medium text-slate-800">{item.name}</td>
                      <td className="px-4 py-3">{item.description || '-'}</td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                            (item.quantity || 0) === 0
                              ? 'bg-red-100 text-red-700'
                              : (item.quantity || 0) <= 5
                                ? 'bg-amber-100 text-amber-700'
                                : 'bg-emerald-100 text-emerald-700'
                          }`}
                        >
                          {item.quantity}
                        </span>
                      </td>
                      <td className="px-4 py-3">{formatCurrency(item.price)}</td>
                      <td className="px-4 py-3">{formatCurrency((item.quantity || 0) * (item.price || 0))}</td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button
                            className="rounded-md bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-700"
                            onClick={() => handleEdit(item)}
                            type="button"
                          >
                            Edit
                          </button>
                          <button
                            className="rounded-md bg-red-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-red-700"
                            onClick={() => handleDelete(item.id)}
                            type="button"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default InventoryPage;