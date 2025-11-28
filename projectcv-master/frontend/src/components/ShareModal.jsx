import React, { useState, useEffect } from 'react';

const API_URL = import.meta.env.VITE_API_URL || '';

export default function SharePage({ cvId }) {
  const [shareLink, setShareLink] = useState('');
  const [copied, setCopied] = useState(false);
  const [isPublic, setIsPublic] = useState(false);
  const [expiresInDays, setExpiresInDays] = useState(7);

  const handleCreateShareLink = async () => {
    try {
      const token = localStorage.getItem('authToken');
      const expiresInSeconds = expiresInDays * 24 * 60 * 60;
      
      const url = API_URL ? `${API_URL}/api/cv/${cvId}/share` : `/api/cv/${cvId}/share`;
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ expiresInSeconds })
      });

      if (!res.ok) throw new Error('Failed to create share link');
      const data = await res.json();
      setShareLink(data.url);
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow">
      <h3 className="text-lg font-semibold mb-4">Share CV</h3>

      <div className="space-y-4">
        <div>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={isPublic}
              onChange={(e) => setIsPublic(e.target.checked)}
              className="w-4 h-4"
            />
            <span className="text-sm">Make CV public</span>
          </label>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Expires in (days)</label>
          <input
            type="number"
            value={expiresInDays}
            onChange={(e) => setExpiresInDays(Number(e.target.value))}
            min="1"
            className="w-full border rounded-md px-3 py-2"
          />
        </div>

        <button
          onClick={handleCreateShareLink}
          className="w-full px-4 py-2 bg-brand-500 text-white rounded-md hover:bg-indigo-600"
        >
          Create Share Link
        </button>

        {shareLink && (
          <div className="p-3 bg-slate-50 rounded border">
            <p className="text-xs text-slate-600 mb-2">Share link:</p>
            <div className="flex gap-2">
              <input
                type="text"
                value={shareLink}
                readOnly
                className="flex-1 border rounded px-2 py-1 text-sm"
              />
              <button
                onClick={handleCopyLink}
                className="px-3 py-1 bg-slate-200 rounded hover:bg-slate-300 text-sm"
              >
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
