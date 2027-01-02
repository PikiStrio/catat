import { useState } from 'react';
import DebtForm from '../components/DebtForm';
import DebtTable from '../components/DebtTable';
import useDebts from '../hooks/useDebts';

function Debts() {
  const { debts, loading, error, addDebt, editDebt, removeDebt } = useDebts();
  const [editing, setEditing] = useState(null);
  const [actionError, setActionError] = useState('');

  const handleSubmit = async (data) => {
    if (!editing) {
      await addDebt(data);
      return;
    }

    await editDebt(editing.id, data);
    setEditing(null);
  };

  const handleEdit = (debt) => {
    setEditing(debt);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (debt) => {
    if (!window.confirm(`Hapus catatan ${debt.personName}?`)) return;

    setActionError('');

    try {
      await removeDebt(debt.id);
      setEditing((current) => (current?.id === debt.id ? null : current));
    } catch (err) {
      setActionError(
        err.response?.data?.message ?? 'Gagal menghapus catatan',
      );
    }
  };

  return (
    <div className="dashboard">
      <header className="page-header">
        <div>
          <p className="eyebrow">CATATAN</p>
          <h1>Daftar Utang dan Piutang</h1>
          <p className="subtitle">Semua transaksi yang sudah tercatat.</p>
        </div>
      </header>

      <section className="transaction-section form-section">
        <div className="section-heading">
          <h2>{editing ? 'Edit Catatan' : 'Tambah Catatan'}</h2>
        </div>
        <DebtForm
          key={editing?.id ?? 'new'}
          debt={editing}
          disabled={loading || Boolean(error)}
          onSubmit={handleSubmit}
          onCancel={() => setEditing(null)}
        />
      </section>

      <section className="transaction-section">
        {actionError && <p className="form-error">{actionError}</p>}
        <DebtTable
          debts={debts}
          loading={loading}
          error={error}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </section>
    </div>
  );
}

export default Debts;
