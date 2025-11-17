import React from 'react';
import Dashboard from './pages/Dashboard';
import EditorPage from './pages/EditorPage';
import MyCVsPage from './pages/MyCVsPage';
import AuthPage from './pages/AuthPage';

export default function App(){
  return (
    <div className="min-h-screen font-inter bg-slate-50 text-slate-800">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-indigo-600 rounded-md flex items-center justify-center text-white font-bold">RB</div>
            <div>
              <h1 className="text-lg font-semibold">Resume Builder</h1>
              <p className="text-sm text-slate-500">Create your professional CV</p>
            </div>
          </div>

          <nav className="flex items-center gap-4">
            <a className="text-sm text-slate-700" href="/">Dashboard</a>
            <a className="text-sm text-slate-700" href="/my-cvs">My CVs</a>
            <a className="text-sm text-slate-700" href="/editor">Editor</a>
            <button
              onClick={()=> window.location.href='/editor'}
              className="ml-4 px-4 py-2 bg-brand-500 text-white rounded-md"
            >
              Create CV
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <RoutesShim />
      </main>

      <footer className="max-w-7xl mx-auto px-6 py-6 text-sm text-slate-500">
        © {new Date().getFullYear()} Resume Builder
      </footer>
    </div>
  );
}

function RoutesShim(){
  const path = window.location.pathname;
  if(path.startsWith('/editor')) return <EditorPage />;
  if(path.startsWith('/my-cvs')) return <MyCVsPage />;
  if(path.startsWith('/auth')) return <AuthPage />;
  return <Dashboard />;
}
