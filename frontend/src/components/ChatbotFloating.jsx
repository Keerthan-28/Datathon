import React, { useState } from 'react';

export default function ChatbotFloating({ token }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [chat, setChat] = useState([]);

  const ask = async () => {
    if (!q) return;
    const res = await fetch('http://localhost:5000/api/chatbot/ask', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({ question: q })
    });
    const data = await res.json();
    setChat(prev => [...prev, { q, a: data.answer }]);
    setQ('');
  };

  return (
    <>
      <div style={{position:'fixed', right:20, bottom:20, zIndex:40}}>
        <button onClick={()=>setOpen(!open)} className="bg-purple-600 text-white p-4 rounded-full shadow-lg">
          💬
        </button>
      </div>

      {open && (
        <div style={{position:'fixed', right:20, bottom:80, width:360, zIndex:40}} className="bg-white rounded-xl shadow-lg p-4">
          <div className="h-48 overflow-auto mb-3">
            {chat.map((m,i)=>(
              <div key={i}>
                <div className="text-sm text-purple-700 font-medium">You:</div>
                <div>{m.q}</div>
                <div className="text-sm text-gray-600 mt-1">Bot: {m.a}</div>
                <hr className="my-2"/>
              </div>
            ))}
            {chat.length===0 && <div className="text-gray-500">Ask anything about your finances…</div>}
          </div>
          <div className="flex gap-2">
            <input value={q} onChange={e=>setQ(e.target.value)} className="flex-1 p-2 border rounded" placeholder="Ask a question..." />
            <button onClick={ask} className="bg-purple-600 text-white px-3 rounded">Ask</button>
          </div>
        </div>
      )}
    </>
  );
}
