import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import TransactionForm from '../components/transactions/TransactionForm';
import { transactionApi } from '../services/api';

export default function AddTransaction() {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleSubmit = async (form) => {
    try {
      await transactionApi.create(form);
      navigate('/transactions');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <Layout title="Add Transaction">
      <TransactionForm onSubmit={handleSubmit} />
      {error && <p className="status-message">{error}</p>}
    </Layout>
  );
}
