import { Link } from 'react-router-dom';
import DebtTable from '../components/DebtTable';
import useDebts from '../hooks/useDebts';
import { formatRupiah } from '../utils/format';

function Dashboard() {
  const { debts, loading, error } = useDebts();

  const totalUnpaid = (type) =>
    debts
      .filter((item) => item.type === type && item.status === 'unpaid')
      .reduce((total, item) => total + item.amount, 0);

  const showValue = (value) => (loading || error ? '-' : value);

  return (
    <div className="dashboard">
      <header className="page-header">
        <div>
          <p className="eyebrow">OVERVIEW</p>
          <h1>Dashboard</h1>
          <p className="subtitle">
            Pantau catatan utang dan piutang kamu di sini.
          </p>
        </div>
      </header>

      <section className="welcome-card">
        <div>
          <p>Ada utang baru? 👀</p>
          <h2>Yang ngutang boleh lupa, catatanmu jangan.</h2>
          <span>Catut dulu sekarang, biar gampang nagih dan nggak lupa bayar.</span>
        </div>
        <div className="welcome-decoration">Rp</div>
      </section>

      <section className="summary-grid">
        <div className="summary-card">
          <div className="summary-top">
            <span>Total Piutang</span>
            <div className="summary-icon green">↗</div>
          </div>
          <h2>{showValue(formatRupiah(totalUnpaid('receivable')))}</h2>
          <p>Uang yang harus kembali ke kamu</p>
        </div>

        <div className="summary-card">
          <div className="summary-top">
            <span>Total Utang</span>
            <div className="summary-icon orange">↙</div>
          </div>
          <h2>{showValue(formatRupiah(totalUnpaid('debt')))}</h2>
          <p>Uang yang harus kamu bayarkan</p>
        </div>

        <div className="summary-card">
          <div className="summary-top">
            <span>Total Catatan</span>
            <div className="summary-icon blue">▤</div>
          </div>
          <h2>{showValue(debts.length)}</h2>
          <p>Semua transaksi tercatat</p>
        </div>
      </section>

      <section className="transaction-section">
        <div className="section-heading">
          <div>
            <h2>Transaksi Terbaru</h2>
            <p>Beberapa catatan yang terakhir dibuat.</p>
          </div>

          <Link to="/debts" className="see-all">
            Lihat semua →
          </Link>
        </div>

        <DebtTable
          debts={debts.slice(0, 5)}
          loading={loading}
          error={error}
        />
      </section>
    </div>
  );
}

export default Dashboard;