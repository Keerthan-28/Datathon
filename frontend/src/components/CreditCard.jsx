import React, { useEffect, useState } from 'react';

export default function CreditCard({ token }) {
  const [scoreData, setScoreData] = useState(null);

  useEffect(()=> {
    if(!token) return;
    fetch('http://localhost:5000/api/dashboard/credit-score', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(r=>r.json())
      .then(setScoreData)
      .catch(console.error);
  }, [token]);

  if(!scoreData) return <div className="p-4">Loading score...</div>;

  const percent = Math.min(100, Math.round((scoreData.score/850)*100));
  return (
    <div className="p-6 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-xl shadow-lg">
      <h3 className="text-sm uppercase">Credit Score</h3>
      <div className="flex items-center justify-between mt-4">
        <div>
          <div className="text-4xl font-extrabold">{scoreData.score}</div>
          <div className="text-sm opacity-90">{scoreData.rank}</div>
        </div>
        <div className="w-32">
          <div className="h-4 bg-white/20 rounded-full overflow-hidden">
            <div style={{width:`${percent}%`}} className="h-4 bg-white/80"></div>
          </div>
          <div className="text-xs mt-2">{percent}% of 850</div>
        </div>
      </div>
    </div>
  );
}
