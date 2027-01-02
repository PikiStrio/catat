import { useEffect, useState } from 'react';
import api from '../services/api';

function useDebts() {
  const [debts, setDebts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    api
      .get('/debts', { signal: controller.signal })
      .then((response) => {
        const newestFirst = [...response.data.data].sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
        );
        setDebts(newestFirst);
        setLoading(false);
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setError('Gagal mengambil data. Pastikan server sudah jalan.');
        setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const addDebt = async (data) => {
    const response = await api.post('/debts', data);
    setDebts((current) => [response.data.data, ...current]);
  };

  const editDebt = async (id, data) => {
    const response = await api.put(`/debts/${id}`, data);
    setDebts((current) =>
      current.map((item) => (item.id === id ? response.data.data : item)),
    );
  };

  const removeDebt = async (id) => {
    await api.delete(`/debts/${id}`);
    setDebts((current) => current.filter((item) => item.id !== id));
  };

  return { debts, loading, error, addDebt, editDebt, removeDebt };
}

export default useDebts;
