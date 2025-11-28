import React, { useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || '';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
      const body = isLogin 
        ? { email, password }
        : { email, password, name };

      const url = API_URL ? `${API_URL}${endpoint}` : endpoint;
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Authentication failed');
      }

      const data = await res.json();
      localStorage.setItem('authToken', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      
      // Redirect to dashboard
      window.history.pushState({}, '', '/');
      window.dispatchEvent(new Event('popstate'));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGuest = () => {
    localStorage.setItem('guestMode', 'true');
    window.history.pushState({}, '', '/editor');
    window.dispatchEvent(new Event('popstate'));
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow">
      <h2 className="text-2xl font-semibold mb-4">
        {isLogin ? 'Sign in to Resume Builder' : 'Create Account'}
      </h2>
      
      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
          {error}
        </div>
      )}

      <form className="space-y-4" onSubmit={handleAuth}>
        {!isLogin && (
          <div>
            <label className="block text-sm text-slate-600">Name</label>
            <input 
              className="mt-1 w-full border rounded-md px-3 py-2" 
              placeholder="Your name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />
          </div>
        )}
        
        <div>
          <label className="block text-sm text-slate-600">Email</label>
          <input 
            className="mt-1 w-full border rounded-md px-3 py-2" 
            placeholder="you@example.com"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-sm text-slate-600">Password</label>
          <input 
            type="password" 
            className="mt-1 w-full border rounded-md px-3 py-2"
            placeholder="••••••••"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="flex items-center gap-3">
          <button 
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-brand-500 text-white rounded-md hover:bg-indigo-600 disabled:opacity-50"
          >
            {loading ? 'Loading...' : isLogin ? 'Sign in' : 'Register'}
          </button>
          <button 
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="px-4 py-2 border rounded-md hover:bg-slate-50"
          >
            {isLogin ? 'Register' : 'Sign in'}
          </button>
        </div>
      </form>

      <div className="mt-6">
        <div className="relative mb-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">Or continue as</span>
          </div>
        </div>

        <button 
          onClick={handleGuest}
          className="w-full px-3 py-2 border rounded-md text-sm hover:bg-slate-50"
        >
          Guest Mode (Data not saved)
        </button>
      </div>

      <div className="mt-6 text-center">
        <div className="text-sm text-slate-500 mb-2">Or continue with</div>
        <div className="flex gap-2 justify-center">
          <button className="px-3 py-2 border rounded-md hover:bg-slate-50">Google</button>
          <button className="px-3 py-2 border rounded-md hover:bg-slate-50">LinkedIn</button>
        </div>
      </div>
    </div>
  );
}
