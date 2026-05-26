import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function Payments() {
  const [payments, setPayments] = useState([]);
  const [pendingRecords, setPendingRecords] = useState([]);
  const [form, setForm] = useState({ receivedBy: '', ParkingRecord: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPayments();
    fetchPendingRecords();
  }, []);

  const fetchPayments = async () => {
    const res = await api.get('/payments');
    setPayments(res.data.data);
  };

  const fetchPendingRecords = async () => {
    const res = await api.get('/parkingrecords');
    setPendingRecords(res.data.data.filter((r) => r.PaymentStatus === 'PENDING'));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/payments', form);
      setForm({ receivedBy: '', ParkingRecord: '' });
      fetchPayments();
      fetchPendingRecords();
    } catch (err) {
      setError(err.response?.data?.message || 'error recording payment');
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Payments</h1>
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Record Payment</h2>
        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
        <form onSubmit={handleSubmit} className="flex gap-4 flex-wrap">
          <input placeholder="Received By (Staff Name)" value={form.receivedBy} onChange={(e) => setForm({ ...form, receivedBy: e.target.value })} required
            className="flex-1 min-w-[200px] px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <select value={form.ParkingRecord} onChange={(e) => setForm({ ...form, ParkingRecord: e.target.value })} required
            className="flex-1 min-w-[250px] px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">Select Pending Record</option>
            {pendingRecords.map((r) => (
              <option key={r._id} value={r._id}>
                {r.BusRecorded?.PlateNumber || 'N/A'} - {(r.TotalAmount || 0).toLocaleString()} RWF
              </option>
            ))}
          </select>
          <button type="submit" className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition">Record Payment</button>
        </form>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-sm text-gray-600">
            <tr>
              <th className="p-3">Date</th>
              <th className="p-3">Received By</th>
              <th className="p-3">Bus</th>
              <th className="p-3">Space</th>
              <th className="p-3">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {payments.map((p) => (
              <tr key={p._id} className="hover:bg-gray-50">
                <td className="p-3">{new Date(p.paymentDate).toLocaleDateString()}</td>
                <td className="p-3">{p.receivedBy}</td>
                <td className="p-3">{p.ParkingRecord?.BusRecorded?.PlateNumber || 'N/A'}</td>
                <td className="p-3">{p.ParkingRecord?.SpaceUsed?.SpaceNumber || 'N/A'}</td>
                <td className="p-3">{(p.ParkingRecord?.TotalAmount || 0).toLocaleString()} RWF</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
