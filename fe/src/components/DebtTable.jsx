import { formatRupiah } from '../utils/format';

function DebtTable({ debts, loading, error, onEdit, onDelete }) {
  const hasActions = Boolean(onEdit && onDelete);
  let message = '';
  if (loading) message = 'Memuat data...';
  else if (error) message = error;
  else if (debts.length === 0) message = 'Belum ada catatan.';

  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Nama</th>
            <th>Keterangan</th>
            <th>Jenis</th>
            <th>Nominal</th>
            <th>Status</th>
            {hasActions && <th>Aksi</th>}
          </tr>
        </thead>

        <tbody>
          {message ? (
            <tr>
              <td colSpan={hasActions ? 6 : 5}>{message}</td>
            </tr>
          ) : (
            debts.map((item) => (
              <tr key={item.id}>
                <td className="person-name">{item.personName}</td>
                <td>{item.description || '-'}</td>
                <td>
                  <span className={`type-badge ${item.type}`}>
                    {item.type === 'receivable' ? 'Piutang' : 'Utang'}
                  </span>
                </td>
                <td className="amount">{formatRupiah(item.amount)}</td>
                <td>
                  <span className={`status-badge ${item.status}`}>
                    {item.status === 'paid' ? 'Lunas' : 'Belum lunas'}
                  </span>
                </td>
                {hasActions && (
                  <td className="row-actions">
                    <button type="button" onClick={() => onEdit(item)}>
                      Edit
                    </button>
                    <button
                      type="button"
                      className="danger"
                      onClick={() => onDelete(item)}
                    >
                      Hapus
                    </button>
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default DebtTable;
