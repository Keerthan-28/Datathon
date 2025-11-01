import React from 'react';

export default function LearnEarn() {
  const quizzes = [
    { id:1, q:'What is an emergency fund?', pts:10 },
    { id:2, q:'What reduces credit score?', pts:15 }
  ];
  return (
    <div className="bg-white rounded-xl p-4 shadow">
      <h3 className="font-semibold text-purple-700">Learn & Earn</h3>
      <div className="mt-3 space-y-3">
        {quizzes.map(q=>(
          <div key={q.id} className="p-3 bg-gray-50 rounded flex justify-between items-center">
            <div>{q.q}</div>
            <button className="bg-indigo-600 text-white px-3 py-1 rounded">Start</button>
          </div>
        ))}
      </div>
    </div>
  );
}
