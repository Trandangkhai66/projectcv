import React, { useState, useEffect } from 'react';

const API_URL = import.meta.env.VITE_API_URL || '';

export default function ProfilePage() {
  const [user, setUser] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    avatar_path: null
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [avatar, setAvatar] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser(u => ({ ...u, [name]: value }));
  };

  const handleAvatarChange = (e) => {
    setAvatar(e.target.files[0]);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const token = localStorage.getItem('authToken');
      const formData = new FormData();
      formData.append('name', user.name);
      formData.append('phone', user.phone);
      formData.append('address', user.address);
      if (avatar) {
        formData.append('avatar', avatar);
      }

      const url = API_URL ? `${API_URL}/api/user/profile` : '/api/user/profile';
      const res = await fetch(url, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });

      if (!res.ok) throw new Error('Failed to update profile');
      
      const data = await res.json();
      setUser(data);
      localStorage.setItem('user', JSON.stringify(data));
      setMessage('Profile updated successfully!');
      setAvatar(null);
    } catch (err) {
      setMessage(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    localStorage.removeItem('guestMode');
    window.history.pushState({}, '', '/auth');
    window.dispatchEvent(new Event('popstate'));
  };

  const handleDeleteAccount = async () => {
    if (!confirm('Are you sure? This action cannot be undone.')) return;

    setLoading(true);
    try {
      const token = localStorage.getItem('authToken');
      const url = API_URL ? `${API_URL}/api/user` : '/api/user';
      const res = await fetch(url, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (!res.ok) throw new Error('Failed to delete account');
      
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      window.history.pushState({}, '', '/auth');
      window.dispatchEvent(new Event('popstate'));
    } catch (err) {
      setMessage(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow">
      <h2 className="text-2xl font-semibold mb-6">My Profile</h2>

      {message && (
        <div className={`mb-4 p-3 rounded border ${message.includes('Error') ? 'bg-red-50 border-red-200 text-red-700' : 'bg-green-50 border-green-200 text-green-700'}`}>
          {message}
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={user.name}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Email</label>
            <input
              type="email"
              value={user.email}
              disabled
              className="w-full border rounded-md px-3 py-2 bg-slate-50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Phone</label>
            <input
              type="tel"
              name="phone"
              value={user.phone}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">Address</label>
            <input
              type="text"
              name="address"
              value={user.address}
              onChange={handleChange}
              className="w-full border rounded-md px-3 py-2"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-600 mb-1">Avatar</label>
          {user.avatar_path && (
            <div className="mb-3">
              <img src={user.avatar_path} alt="Avatar" className="w-20 h-20 rounded-md" />
            </div>
          )}
          <input
            type="file"
            accept="image/*"
            onChange={handleAvatarChange}
            className="w-full border rounded-md px-3 py-2"
          />
        </div>

        <div className="flex gap-2">
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-brand-500 text-white rounded-md hover:bg-indigo-600 disabled:opacity-50"
          >
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="px-4 py-2 border rounded-md hover:bg-slate-50"
          >
            Logout
          </button>
          <button
            type="button"
            onClick={handleDeleteAccount}
            disabled={loading}
            className="px-4 py-2 border border-red-300 text-red-600 rounded-md hover:bg-red-50 disabled:opacity-50"
          >
            Delete Account
          </button>
        </div>
      </form>
    </div>
  );
}
