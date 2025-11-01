import React from 'react';

export default function Profile() {
  return (
    <div className="bg-white rounded-xl p-4 shadow">
      <h3 className="font-semibold text-purple-700">Profile & Settings</h3>
      <div className="mt-3">
        <div className="mb-2">Language: <strong>English</strong></div>
        <div className="mb-2">Data privacy: <em>Consent given</em></div>
        <div>Connected accounts: UPI (mock)</div>
      </div>
    </div>
  );
}
