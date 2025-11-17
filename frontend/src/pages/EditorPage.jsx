import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { exportToPDF, exportToDocx } from '../utils/exportUtils';

const API_URL = import.meta.env.VITE_API_URL || '';

const TEMPLATES = {
  modern: { name: 'Modern', colors: ['#0EA5E9', '#0284C7'], font: 'Inter' },
  classic: { name: 'Classic', colors: ['#1F2937', '#374151'], font: 'Georgia' },
  minimalist: { name: 'Minimalist', colors: ['#000000', '#666666'], font: 'Helvetica' }
};

const SECTION_TYPES = [
  { id: 'personal', label: 'Personal Info', icon: '👤' },
  { id: 'experience', label: 'Experience', icon: '💼' },
  { id: 'education', label: 'Education', icon: '🎓' },
  { id: 'skills', label: 'Skills', icon: '⚙️' },
  { id: 'projects', label: 'Projects', icon: '📁' },
  { id: 'certificates', label: 'Certificates', icon: '🏆' },
  { id: 'activities', label: 'Activities', icon: '🎯' }
];

export default function EditorPage() {
  const [template, setTemplate] = useState('modern');
  const [meta, setMeta] = useState({ name: 'Nguyễn Văn A', title: 'Frontend Developer' });
  const [sections, setSections] = useState([
    { id: uuidv4(), type: 'experience', title: 'Kinh nghiệm', content: '- Công ty A: ...\n- Công ty B: ...' },
    { id: uuidv4(), type: 'education', title: 'Học vấn', content: 'Đại học XYZ - Công nghệ thông tin' },
    { id: uuidv4(), type: 'skills', title: 'Kỹ năng', content: 'React, Node.js, Python, SQL' }
  ]);
  const [draggedId, setDraggedId] = useState(null);

  function addSection(type) {
    const typeData = SECTION_TYPES.find(t => t.id === type);
    setSections(s => [...s, {
      id: uuidv4(),
      type,
      title: typeData.label,
      content: ''
    }]);
  }

  function removeSection(id) {
    setSections(s => s.filter(x => x.id !== id));
  }

  function updateSection(id, key, value) {
    setSections(s => s.map(x => x.id === id ? { ...x, [key]: value } : x));
  }

  function handleDragStart(id) {
    setDraggedId(id);
  }

  function handleDragOver(e) {
    e.preventDefault();
  }

  function handleDrop(id) {
    if (draggedId === id) return;
    
    const draggedIndex = sections.findIndex(s => s.id === draggedId);
    const targetIndex = sections.findIndex(s => s.id === id);
    
    const newSections = [...sections];
    [newSections[draggedIndex], newSections[targetIndex]] = [newSections[targetIndex], newSections[draggedIndex]];
    
    setSections(newSections);
    setDraggedId(null);
  }

  function saveDraft() {
    const payload = { meta, sections, template, updated: new Date().toISOString() };
    localStorage.setItem('cv_draft', JSON.stringify(payload));
    alert('Saved draft to localStorage');
  }

  async function saveToServer() {
    try {
      const token = localStorage.getItem('authToken');
      if (!token) {
        alert('Please login to save to server');
        return;
      }

      const payload = { meta, sections, template };
      const endpoint = API_URL ? `${API_URL}/api/cv` : '/api/cv';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) throw new Error('Server responded ' + res.status);
      const data = await res.json();
      alert('Saved to server: ' + (data.id || 'ok'));
    } catch (err) {
      console.error(err);
      alert('Failed to save to server. Make sure backend is running.');
    }
  }

  function handleExportPDF() {
    exportToPDF(meta, sections, template, TEMPLATES[template]);
  }

  function handleExportDocx() {
    exportToDocx(meta, sections);
  }

  const templateData = TEMPLATES[template];

  return (
    <div className="grid grid-cols-12 gap-6">
      <section className="col-span-8">
        <div className="bg-white p-6 rounded-lg shadow">
          {/* Template Selection */}
          <div className="mb-6 pb-6 border-b">
            <label className="block text-sm font-medium text-slate-600 mb-2">Template</label>
            <div className="flex gap-3">
              {Object.entries(TEMPLATES).map(([key, value]) => (
                <button
                  key={key}
                  onClick={() => setTemplate(key)}
                  className={`px-3 py-2 rounded-md border ${
                    template === key
                      ? 'border-brand-500 bg-blue-50'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {value.name}
                </button>
              ))}
            </div>
          </div>

          {/* Meta Info */}
          <div className="flex items-center gap-4 mb-6">
            <input
              className="border rounded-md px-3 py-2 w-64"
              value={meta.name}
              onChange={e => setMeta(m => ({ ...m, name: e.target.value }))}
              placeholder="Full Name"
            />
            <input
              className="border rounded-md px-3 py-2 w-64"
              value={meta.title}
              onChange={e => setMeta(m => ({ ...m, title: e.target.value }))}
              placeholder="Job Title"
            />
          </div>

          {/* Sections with Drag & Drop */}
          <div className="space-y-4 mb-6">
            {sections.map((s) => (
              <div
                key={s.id}
                draggable
                onDragStart={() => handleDragStart(s.id)}
                onDragOver={handleDragOver}
                onDrop={() => handleDrop(s.id)}
                className={`p-4 bg-slate-50 rounded-md border-2 cursor-move transition ${
                  draggedId === s.id ? 'border-brand-500 opacity-50' : 'border-transparent'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">{SECTION_TYPES.find(t => t.id === s.type)?.icon || '📄'}</span>
                  <input
                    className="flex-1 border rounded px-2 py-1 font-medium"
                    value={s.title}
                    onChange={e => updateSection(s.id, 'title', e.target.value)}
                    placeholder="Section Title"
                  />
                  <button
                    onClick={() => removeSection(s.id)}
                    className="px-2 py-1 text-red-600 hover:bg-red-50 rounded"
                  >
                    ✕
                  </button>
                </div>
                <textarea
                  className="w-full border rounded px-2 py-1"
                  rows={3}
                  value={s.content}
                  onChange={e => updateSection(s.id, 'content', e.target.value)}
                  placeholder="Section Content"
                />
              </div>
            ))}
          </div>

          {/* Add Section */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-slate-600 mb-2">Add Section</label>
            <div className="grid grid-cols-4 gap-2">
              {SECTION_TYPES.map(type => (
                <button
                  key={type.id}
                  onClick={() => addSection(type.id)}
                  className="px-2 py-2 border rounded-md hover:bg-slate-100 text-xs text-center"
                >
                  {type.icon} {type.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Preview & Actions */}
      <aside className="col-span-4">
        <div className="bg-white p-4 rounded-lg shadow-sm sticky top-6">
          <h3 className="font-semibold mb-4">Preview</h3>
          <div className="p-4 rounded border" style={{ borderColor: templateData.colors[0] }}>
            <h4 className="font-bold text-lg" style={{ color: templateData.colors[0] }}>
              {meta.name}
            </h4>
            <p className="text-sm" style={{ color: templateData.colors[1] }}>
              {meta.title}
            </p>
            <div className="mt-3 space-y-3">
              {sections.map(s => (
                <div key={s.id}>
                  <h5 className="font-medium text-sm" style={{ color: templateData.colors[0] }}>
                    {s.title}
                  </h5>
                  <p className="text-xs text-slate-600 whitespace-pre-line">{s.content}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2">
            <button
              onClick={saveDraft}
              className="px-4 py-2 bg-slate-100 rounded-md hover:bg-slate-200 text-sm"
            >
              Save Draft
            </button>
            <button
              onClick={saveToServer}
              className="px-4 py-2 bg-brand-500 text-white rounded-md hover:bg-indigo-600 text-sm"
            >
              Save to Server
            </button>
            <button
              onClick={handleExportPDF}
              className="px-4 py-2 border rounded-md hover:bg-slate-50 text-sm"
            >
              Export PDF
            </button>
            <button
              onClick={handleExportDocx}
              className="px-4 py-2 border rounded-md hover:bg-slate-50 text-sm"
            >
              Export DOCX
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
