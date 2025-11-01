import React from 'react';

export default function Sidebar({ onLogout, setView, currentView }) {
  const items = [
    { key: 'dashboard', label: 'Dashboard' },
    { key: 'credit', label: 'Credit Insights' },
    { key: 'security', label: 'Security Center' },
    { key: 'learn', label: 'Learn & Earn' },
    { key: 'profile', label: 'Profile' }
  ];
  return (
    <aside className="w-56 p-4 bg-white/90 rounded-2xl shadow">
      <h3 className="text-xl font-bold mb-4 text-purple-700">Smart Finance</h3>
      <ul className="space-y-2">
        {items.map(it=>(
          <li key={it.key}>
            <button
              className={`w-full text-left px-3 py-2 rounded ${currentView===it.key?'bg-purple-700 text-white':'text-gray-700'}`}
              onClick={()=>setView(it.key)}
            >
              {it.label}
            </button>
          </li>
        ))}
      </ul>
      <div className="mt-6">
        <button onClick={onLogout} className="w-full bg-red-500 text-white py-2 rounded">Logout</button>
      </div>
    </aside>
  );
}
