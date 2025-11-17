import React from 'react';

export default function Dashboard(){
  return (
    <div className="grid grid-cols-12 gap-6">
      <aside className="col-span-3 bg-white p-4 rounded-lg shadow">
        <h3 className="font-semibold mb-3">Welcome back</h3>
        <p className="text-sm text-slate-500">Create, edit and manage your professional CVs.</p>
        <div className="mt-6">
          <button
            onClick={()=> window.location.href='/editor'}
            className="w-full px-4 py-2 bg-brand-500 text-white rounded-md"
          >
            New CV
          </button>
        </div>
      </aside>

      <section className="col-span-9">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold">Your Recent CVs</h2>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 rounded-lg border">
              <div className="h-32 bg-white rounded-md flex items-center justify-center text-slate-400">Preview</div>
              <h4 className="mt-3 font-medium">Frontend Developer CV</h4>
              <p className="text-sm text-slate-500">Last updated: 2025-11-14</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg border">
              <div className="h-32 bg-white rounded-md flex items-center justify-center text-slate-400">Preview</div>
              <h4 className="mt-3 font-medium">Minimalist CV</h4>
              <p className="text-sm text-slate-500">Last updated: 2025-11-10</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
