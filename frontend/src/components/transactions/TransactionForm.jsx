import { useState } from 'react';
import Button from '../common/Button';
import Card from '../common/Card';

const categories = ['Salary', 'Food', 'Rent', 'Travel', 'Utilities', 'Shopping'];

export default function TransactionForm({ onSubmit }) {
  const [form, setForm] = useState({ amount: '', type: 'expense', category: '', date: '', note: '' });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(form);
  };

  return (
    <Card title="Add Transaction" fullWidth>
      <form className="form-row" onSubmit={handleSubmit}>
        <label>
          Amount
          <input name="amount" type="number" value={form.amount} onChange={handleChange} required />
        </label>
        <label>
          Type
          <select name="type" value={form.type} onChange={handleChange}>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </label>
        <label>
          Category
          <select name="category" value={form.category} onChange={handleChange} required>
            <option value="">Choose category</option>
            {categories.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </label>
        <label>
          Date
          <input name="date" type="date" value={form.date} onChange={handleChange} required />
        </label>
        <label>
          Note
          <input name="note" type="text" value={form.note} onChange={handleChange} />
        </label>
        <Button type="submit">Save Transaction</Button>
      </form>
    </Card>
  );
}
