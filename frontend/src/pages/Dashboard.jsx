import React, { useState } from 'react';

const TIPS = [
  {
    title: 'Make Your CV Stand Out',
    tips: [
      '✓ Keep it to 1-2 pages',
      '✓ Use clear, readable fonts',
      '✓ Include quantifiable achievements',
      '✓ Tailor to job description'
    ]
  },
  {
    title: 'Best CV Practices',
    tips: [
      '✓ Start with strong summary',
      '✓ Lead with most recent experience',
      '✓ Use action verbs in descriptions',
      '✓ Proofread carefully'
    ]
  }
];

export default function Dashboard() {
  const user = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null;
  const isLoggedIn = localStorage.getItem('authToken');
  const [expandedTip, setExpandedTip] = useState(0);

  const handleNewCV = () => {
    window.history.pushState({}, '', '/editor');
    window.dispatchEvent(new Event('popstate'));
  };

  const handleViewCVs = () => {
    window.history.pushState({}, '', '/my-cvs');
    window.dispatchEvent(new Event('popstate'));
  };

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-brand-500 to-indigo-600 text-white p-8 rounded-lg shadow">
        <h2 className="text-3xl font-bold mb-2">
          Welcome {isLoggedIn && user?.name ? user.name : 'to Resume Builder'}!
        </h2>
        <p className="text-indigo-100 mb-4">
          Create, edit, and share your professional CV in just a few minutes
        </p>
        <div className="flex gap-3">
          <button
            onClick={handleNewCV}
            className="px-6 py-2 bg-white text-brand-600 rounded-md font-medium hover:bg-slate-50"
          >
            Create New CV
          </button>
          {isLoggedIn && (
            <button
              onClick={handleViewCVs}
              className="px-6 py-2 border-2 border-white text-white rounded-md font-medium hover:bg-white hover:text-brand-600"
            >
              View My CVs
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Quick Stats */}
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-3xl font-bold text-brand-500 mb-2">3</div>
          <p className="text-slate-600">CVs Created</p>
          <p className="text-xs text-slate-500 mt-2">In this account</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-3xl font-bold text-emerald-500 mb-2">2</div>
          <p className="text-slate-600">Drafts Saved</p>
          <p className="text-xs text-slate-500 mt-2">Ready to edit</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="text-3xl font-bold text-purple-500 mb-2">5</div>
          <p className="text-slate-600">Templates Available</p>
          <p className="text-xs text-slate-500 mt-2">Choose your style</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Features */}
        <FeatureCard
          icon="📝"
          title="Multiple Templates"
          description="Choose from modern, classic, and minimalist designs"
        />
        <FeatureCard
          icon="🎨"
          title="Customization"
          description="Adjust fonts, colors, and layouts to match your style"
        />
        <FeatureCard
          icon="📥"
          title="Easy Export"
          description="Download as PDF or DOCX for any application"
        />
        <FeatureCard
          icon="🔗"
          title="Share Links"
          description="Create secure links to share your CV online"
        />
        <FeatureCard
          icon="📋"
          title="Multiple Versions"
          description="Keep and manage different CV versions"
        />
        <FeatureCard
          icon="💾"
          title="Auto Save"
          description="Your work is automatically saved as you type"
        />
      </div>

      {/* Tips Section */}
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-xl font-semibold mb-4">💡 Tips for a Great CV</h3>
        <div className="space-y-3">
          {TIPS.map((tip, idx) => (
            <div key={idx} className="border rounded-lg">
              <button
                onClick={() => setExpandedTip(expandedTip === idx ? -1 : idx)}
                className="w-full p-4 flex items-center justify-between hover:bg-slate-50"
              >
                <span className="font-medium text-left">{tip.title}</span>
                <span className="text-xl">{expandedTip === idx ? '−' : '+'}</span>
              </button>
              {expandedTip === idx && (
                <div className="px-4 pb-4 border-t">
                  <ul className="space-y-2">
                    {tip.tips.map((t, i) => (
                      <li key={i} className="text-sm text-slate-700">{t}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-slate-100 p-8 rounded-lg text-center">
        <h3 className="text-xl font-semibold mb-2">Ready to get started?</h3>
        <p className="text-slate-600 mb-4">Build your professional CV in minutes</p>
        <button
          onClick={handleNewCV}
          className="px-8 py-3 bg-brand-500 text-white rounded-md hover:bg-indigo-600 font-medium"
        >
          Start Building Now
        </button>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-md transition">
      <div className="text-3xl mb-3">{icon}</div>
      <h4 className="font-semibold mb-2">{title}</h4>
      <p className="text-sm text-slate-600">{description}</p>
    </div>
  );
}
