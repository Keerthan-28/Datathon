import React, { useEffect, useState } from 'react';

export default function IncomeExpense({ token }) {
  const [transactions, setTransactions] = useState([]);

  useEffect(()=>{
    if(!token) return;
    fetch('http://localhost:5000/api/dashboard/transactions', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(r=>r.json())
      .then(setTransactions)
      .catch(console.error);
  }, [token]);

  const income = transactions.filter(t=>t.type==='income').reduce((s,t)=>s+ (+t.amount),0);
  const expense = transactions.filter(t=>t.type==='expense').reduce((s,t)=>s+ (+t.amount),0);

  return (
    <div className="bg-white rounded-xl p-4 shadow">
      <h3 className="font-semibold text-lg text-purple-700">Income & Expense</h3>
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div className="p-4 bg-green-50 rounded">
          <div className="text-xs">Income</div>
          <div className="text-2xl font-bold">₹{income.toLocaleString()}</div>
        </div>
        <div className="p-4 bg-red-50 rounded">
          <div className="text-xs">Expense</div>
          <div className="text-2xl font-bold">₹{expense.toLocaleString()}</div>
        </div>
      </div>

      <div className="mt-4">
        <h4 className="text-sm font-medium">Recent transactions</h4>
        <ul className="mt-2 space-y-2 max-h-40 overflow-auto">
          {transactions.map(tx=>(
            <li key={tx.id} className="flex justify-between bg-gray-50 p-2 rounded">
              <div>
                <div className="font-medium">{tx.category}</div>
                <div className="text-xs text-gray-500">{new Date(tx.date).toLocaleString()}</div>
              </div>
              <div className={tx.type==='income'?'text-green-600':'text-red-600'}>
                {tx.type==='income'?'+':'-'} ₹{tx.amount}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
