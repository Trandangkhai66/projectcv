import React from 'react';

export default function MyCVsPage(){
  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold">My CVs</h2>
          <div className="flex items-center gap-2">
            <button className="px-3 py-2 border rounded-md text-sm">Import</button>
            <button className="px-3 py-2 bg-brand-500 text-white rounded-md">New CV</button>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-6">
          <Card name="Nguyễn Văn A - Frontend" date="2025-11-14" />
          <Card name="Minimalist - Template" date="2025-11-10" />
          <Card name="Data Analyst CV" date="2025-10-01" />
        </div>
      </div>
    </div>
  );
}

function Card({name,date}){
  return (
    <div className="bg-white rounded-lg shadow-sm p-4">
      <div className="h-40 bg-gradient-to-b from-white to-slate-50 rounded-md border flex items-center justify-center text-slate-400">Preview</div>
      <h3 className="mt-3 font-medium">{name}</h3>
      <p className="text-sm text-slate-500">{date}</p>
      <div className="mt-3 flex gap-2">
        <a className="text-sm text-brand-500" href="/editor">Edit</a>
        <button className="ml-auto text-sm text-slate-600">Delete</button>
      </div>
    </div>
  );
}
