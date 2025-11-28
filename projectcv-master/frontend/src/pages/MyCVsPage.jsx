import React, { useState, useEffect } from 'react';

const API_URL = import.meta.env.VITE_API_URL || '';

export default function MyCVsPage() {
  const [cvs, setCvs] = useState([
    { id: 1, title: 'Nguyễn Văn A - Frontend', updated_at: '2025-11-14', template: 'modern' },
    { id: 2, title: 'Minimalist - Template', updated_at: '2025-11-10', template: 'minimalist' },
    { id: 3, title: 'Data Analyst CV', updated_at: '2025-10-01', template: 'classic' }
  ]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCVs();
  }, []);

  const fetchCVs = async () => {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) return;

      const url = API_URL ? `${API_URL}/api/cv` : '/api/cv';
      const res = await fetch(url, {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (res.ok) {
        const data = await res.json();
        setCvs(data);
      }
    } catch (err) {
      console.error('Failed to fetch CVs:', err);
    }
  };

  const handleNewCV = () => {
    window.history.pushState({}, '', '/editor');
    window.dispatchEvent(new Event('popstate'));
  };

  const handleDuplicate = async (cvId) => {
    try {
      setLoading(true);
      const token = localStorage.getItem('authToken');
      const url = API_URL ? `${API_URL}/api/cv/${cvId}/duplicate` : `/api/cv/${cvId}/duplicate`;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (!res.ok) throw new Error('Failed to duplicate CV');
      await fetchCVs();
      alert('CV duplicated successfully!');
    } catch (err) {
      alert(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (cvId) => {
    if (!confirm('Are you sure you want to delete this CV?')) return;

    try {
      setLoading(true);
      const token = localStorage.getItem('authToken');
      const url = API_URL ? `${API_URL}/api/cv/${cvId}` : `/api/cv/${cvId}`;
      const res = await fetch(url, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (!res.ok) throw new Error('Failed to delete CV');
      setCvs(cvs.filter(c => c.id !== cvId));
      alert('CV deleted successfully!');
    } catch (err) {
      alert(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (cvId) => {
    localStorage.setItem('currentCVId', cvId);
    window.history.pushState({}, '', '/editor');
    window.dispatchEvent(new Event('popstate'));
  };

  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">My CVs</h2>
          <div className="flex items-center gap-2">
            <button className="px-3 py-2 border rounded-md text-sm hover:bg-slate-50">Import</button>
            <button
              onClick={handleNewCV}
              className="px-3 py-2 bg-brand-500 text-white rounded-md hover:bg-indigo-600"
            >
              New CV
            </button>
          </div>
        </div>

        {cvs.length === 0 ? (
          <div className="col-span-12 text-center py-12">
            <p className="text-slate-500 mb-4">No CVs yet. Create your first one!</p>
            <button
              onClick={handleNewCV}
              className="px-4 py-2 bg-brand-500 text-white rounded-md hover:bg-indigo-600"
            >
              Create CV
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-6">
            {cvs.map(cv => (
              <Card
                key={cv.id}
                cv={cv}
                onEdit={handleEdit}
                onDuplicate={handleDuplicate}
                onDelete={handleDelete}
                loading={loading}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Card({ cv, onEdit, onDuplicate, onDelete, loading }) {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4 hover:shadow-md transition">
      <div className="h-40 bg-gradient-to-b from-white to-slate-50 rounded-md border flex items-center justify-center text-slate-400 mb-3">
        Preview
      </div>
      <h3 className="font-medium text-slate-900">{cv.title}</h3>
      <p className="text-sm text-slate-500 mb-3">
        {new Date(cv.updated_at).toLocaleDateString()}
      </p>
      <div className="flex flex-col gap-2">
        <button
          onClick={() => onEdit(cv.id)}
          className="text-sm text-brand-500 hover:text-indigo-700 font-medium"
        >
          ✏️ Edit
        </button>
        <button
          onClick={() => onDuplicate(cv.id)}
          disabled={loading}
          className="text-sm text-slate-600 hover:text-slate-800 disabled:opacity-50"
        >
          📋 Duplicate
        </button>
        <button
          onClick={() => onDelete(cv.id)}
          disabled={loading}
          className="text-sm text-red-600 hover:text-red-800 disabled:opacity-50"
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}

