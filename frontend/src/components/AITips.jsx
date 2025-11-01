import React, { useEffect, useState } from 'react';

export default function AITips({ token }) {
  const [tips, setTips] = useState([]);

  useEffect(()=>{
    if(!token) return;
    fetch('http://localhost:5000/api/dashboard/ai-tips', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(r=>r.json()).then(data=>setTips(data.tips || []));
  }, [token]);

  return (
    <div className="bg-white rounded-xl p-4 shadow">
      <h3 className="font-semibold text-purple-700">AI Tips</h3>
      <ul className="mt-3 space-y-2">
        {tips.map(t=>(
          <li key={t.id} className="p-3 bg-gray-50 rounded">
            <div className="font-medium">{t.title}</div>
            <div className="text-sm text-gray-600">{t.detail}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
