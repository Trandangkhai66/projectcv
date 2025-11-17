import React, {useState} from 'react';
import { v4 as uuidv4 } from 'uuid';

export default function EditorPage(){
  const [meta, setMeta] = useState({name:'Nguyễn Văn A', title:'Frontend Developer'});
  const [sections, setSections] = useState([
    {id: uuidv4(), title:'Tóm tắt', content:'Tóm tắt chuyên môn...'},
    {id: uuidv4(), title:'Kinh nghiệm', content:'- Công ty A: ...\n- Công ty B: ...'},
    {id: uuidv4(), title:'Học vấn', content:'Đại học XYZ - Công nghệ thông tin'}
  ]);

  function addSection(){
    setSections(s=>[...s, {id: uuidv4(), title:'Mục mới', content:''}]);
  }
  function updateSection(id, key, value){
    setSections(s=>s.map(x=> x.id===id ? {...x, [key]:value} : x));
  }

  function saveDraft(){
    const payload = {meta, sections, updated: new Date().toISOString()};
    localStorage.setItem('cv_draft', JSON.stringify(payload));
    alert('Saved draft to localStorage');
  }

  async function saveToServer(){
    try{
      const payload = {meta, sections};
      const res = await fetch('/api/cv/save', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(payload)
      });
      if(!res.ok) throw new Error('Server responded ' + res.status);
      const data = await res.json();
      alert('Saved to server: ' + (data.id || 'ok'));
    }catch(err){
      console.error(err);
      alert('Failed to save to server. See console for details.');
    }
  }

  function exportDocx(){
    // create a simple text-based .docx file (not proper docx, but triggers download)
    let text = meta.name + '\n' + meta.title + '\n\n';
    sections.forEach(s=>{
      text += s.title + '\n' + s.content + '\n\n';
    });
    const blob = new Blob([text], {type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = (meta.name || 'cv') + '.docx';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="grid grid-cols-12 gap-6">
      <section className="col-span-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="flex items-center gap-4">
            <div>
              <input className="border rounded-md px-3 py-2 w-64" value={meta.name} onChange={e=>setMeta(m=>({...m, name:e.target.value}))} />
            </div>
            <div>
              <input className="border rounded-md px-3 py-2 w-64" value={meta.title} onChange={e=>setMeta(m=>({...m, title:e.target.value}))} />
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {sections.map(s=>(
              <div key={s.id} className="p-4 bg-slate-50 rounded-md">
                <input className="w-full border rounded px-2 py-1 mb-2" value={s.title} onChange={e=>updateSection(s.id,'title',e.target.value)} />
                <textarea className="w-full border rounded px-2 py-1" rows={4} value={s.content} onChange={e=>updateSection(s.id,'content',e.target.value)} />
              </div>
            ))}
            <div>
              <button onClick={addSection} className="px-3 py-2 bg-slate-200 rounded-md">Add section</button>
            </div>
          </div>
        </div>
      </section>

      <aside className="col-span-4">
        <div className="bg-white p-4 rounded-lg shadow-sm">
          <h3 className="font-semibold">Preview</h3>
          <div className="mt-3 p-3 bg-slate-50 rounded">
            <h4 className="font-medium">{meta.name}</h4>
            <p className="text-sm text-slate-600">{meta.title}</p>
            <div className="mt-3 space-y-2">
              {sections.map(s=>(
                <div key={s.id}>
                  <h5 className="font-medium">{s.title}</h5>
                  <div className="text-sm whitespace-pre-line text-slate-700">{s.content}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <button onClick={saveDraft} className="px-4 py-2 bg-slate-100 rounded-md">Save Draft</button>
            <button onClick={saveToServer} className="px-4 py-2 bg-brand-500 text-white rounded-md">Save to Server</button>
            <button onClick={exportDocx} className="px-4 py-2 border rounded-md">Export DOCX</button>
          </div>
        </div>
      </aside>
    </div>
  );
}
