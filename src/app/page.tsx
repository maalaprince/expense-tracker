"use client";
import { useState } from "react";

type Expense = {
  id: number;
  name: string;
  amount: number;
  category: string;
  date: string;
};

export default function ExpenseTracker() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const addExpense = () => {
    if (!name || !amount || !category) return;
    const newExpense: Expense = {
      id: Date.now(),
      name,
      amount: parseFloat(amount),
      category,
      date: new Date().toLocaleDateString(),
    };
    setExpenses([...expenses, newExpense]);
    setName("");
    setAmount("");
    setCategory("");
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-black p-4">
      <div className="bg-white rounded-2xl shadow-md p-8 w-full max-w-2xl">
        <h1 className="text-3xl font-bold text-center mb-6 flex items-center justify-center gap-2">
          <span role="img" aria-label="money-bag">💰</span>
          Expense Tracker
        </h1>

        {/* Inputs */}
        <div className="flex flex-col md:flex-row gap-4 mb-4">
          <input
            type="text"
            placeholder="Expense Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border rounded-md p-2 text-black flex-1"
          />
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="border rounded-md p-2 text-black flex-1"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border rounded-md p-2 text-black flex-1"
          >
            <option value="">Select Category</option>
            <option value="Food">Food</option>
            <option value="Transportation">Transportation</option>
            <option value="Shopping">Shopping</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <button
          onClick={addExpense}
          className="bg-black text-white px-4 py-2 rounded-md w-full hover:bg-gray-800"
        >
          Add Expense
        </button>

        {/* Expense List */}
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-3">Recent Expenses</h2>
          <ul>
            {expenses.map((exp) => (
              <li
                key={exp.id}
                className="flex justify-between items-center bg-gray-100 rounded-lg p-3 mb-2"
              >
                <div>
                  <span className="font-semibold">{exp.name}</span> —{" "}
                  <span className="text-gray-600 text-sm">
                    {exp.category} • {exp.date}
                  </span>
                </div>
                <span className="font-bold">₱{exp.amount.toFixed(2)}</span>
              </li>
            ))}
          </ul>

          <div className="text-right font-semibold mt-2">
            Total: ₱
            {expenses.reduce((sum, exp) => sum + exp.amount, 0).toFixed(2)}
          </div>
        </div>
      </div>
    </main>
  );
}
