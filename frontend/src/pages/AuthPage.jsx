import React from 'react';

export default function AuthPage(){
  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow">
      <h2 className="text-2xl font-semibold mb-4">Sign in to Resume Builder</h2>
      <form className="space-y-4">
        <div>
          <label className="block text-sm text-slate-600">Email</label>
          <input className="mt-1 w-full border rounded-md px-3 py-2" placeholder="you@example.com" />
        </div>
        <div>
          <label className="block text-sm text-slate-600">Password</label>
          <input type="password" className="mt-1 w-full border rounded-md px-3 py-2" />
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-brand-500 text-white rounded-md">Sign in</button>
          <button className="px-4 py-2 border rounded-md">Register</button>
        </div>
      </form>
      <div className="mt-6 text-center">
        <div className="text-sm text-slate-500 mb-2">Or continue with</div>
        <div className="flex gap-2 justify-center">
          <button className="px-3 py-2 border rounded-md">Google</button>
          <button className="px-3 py-2 border rounded-md">LinkedIn</button>
        </div>
      </div>
    </div>
  );
}
