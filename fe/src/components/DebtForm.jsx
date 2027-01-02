import { useState } from 'react';

const emptyForm = {
  personName: '',
  amount: '',
  description: '',
  type: 'receivable',
  status: 'unpaid',
};

function DebtForm({ debt, disabled, onSubmit, onCancel }) {
  const [form, setForm] = useState(() =>
    debt ? { ...debt, description: debt.description ?? '' } : emptyForm,
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const personName = form.personName.trim();
    if (!personName) {
      setError('Nama wajib diisi');
      return;
    }

    setSaving(true);
    setError('');

    try {
      await onSubmit({
        personName,
        amount: Number(form.amount),
        description: form.description.trim(),
        type: form.type,
        status: form.status,
      });
      setForm(emptyForm);
    } catch (err) {
      setError(err.response?.data?.message ?? 'Gagal menyimpan catatan');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="debt-form" onSubmit={handleSubmit}>
      <label>
        Nama
        <input
          name="personName"
          value={form.personName}
          onChange={handleChange}
          maxLength={255}
          required
        />
      </label>

      <label>
        Nominal (Rp)
        <input
          name="amount"
          type="number"
          min="1"
          max="2147483647"
          step="1"
          value={form.amount}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Jenis
        <select name="type" value={form.type} onChange={handleChange}>
          <option value="receivable">Piutang (orang berutang ke kamu)</option>
          <option value="debt">Utang (kamu yang berutang)</option>
        </select>
      </label>

      {debt && (
        <label>
          Status
          <select name="status" value={form.status} onChange={handleChange}>
            <option value="unpaid">Belum lunas</option>
            <option value="paid">Lunas</option>
          </select>
        </label>
      )}

      <label>
        Keterangan
        <input
          name="description"
          value={form.description}
          onChange={handleChange}
          maxLength={255}
        />
      </label>

      {error && <p className="form-error">{error}</p>}

      <div className="form-actions">
        <button type="submit" disabled={disabled || saving}>
          {saving ? 'Menyimpan...' : debt ? 'Simpan perubahan' : 'Tambah'}
        </button>
        {debt && (
          <button type="button" onClick={onCancel} disabled={saving}>
            Batal
          </button>
        )}
      </div>
    </form>
  );
}

export default DebtForm;
