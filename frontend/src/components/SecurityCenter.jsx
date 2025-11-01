import React from 'react';

export default function SecurityCenter() {
  const alerts = [
    { id:1, type:'Fraud', msg:'Suspicious login from new device', date: new Date() },
    { id:2, type:'Info', msg:'Password changed successfully', date: new Date() }
  ];
  return (
    <div className="bg-white rounded-xl p-4 shadow">
      <h3 className="font-semibold text-purple-700">Security Center</h3>
      <ul className="mt-3 space-y-2">
        {alerts.map(a=>(
          <li key={a.id} className="p-3 bg-gray-50 rounded">
            <div className="font-medium">{a.type}</div>
            <div className="text-sm text-gray-600">{a.msg}</div>
            <div className="text-xs text-gray-400 mt-1">{a.date.toLocaleString()}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
