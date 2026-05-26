import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function ParkingRecords() {
  const [records, setRecords] = useState([]);
  const [buses, setBuses] = useState([]);
  const [spaces, setSpaces] = useState([]);
  const [form, setForm] = useState({ DurationDays: '', BusRecorded: '', SpaceUsed: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    fetchRecords();
    fetchBuses();
    fetchSpaces();
  }, []);

  const fetchRecords = async () => {
    const res = await api.get('/parkingrecords');
    setRecords(res.data.data);
  };

  const fetchBuses = async () => {
    const res = await api.get('/buses');
    setBuses(res.data.data);
  };

  const fetchSpaces = async () => {
    const res = await api.get('/spaces');
    setSpaces(res.data.data.filter((s) => s.Status === 'AVAILABLE'));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/parkingrecords', { ...form, DurationDays: Number(form.DurationDays) });
      setForm({ DurationDays: '', BusRecorded: '', SpaceUsed: '' });
      fetchRecords();
      fetchSpaces();
    } catch (err) {
      setError(err.response?.data?.message || 'error creating record');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this record?')) return;
    await api.delete(`/parkingrecords/${id}`);
    fetchRecords();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Parking Records</h1>
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Check-In Bus</h2>
        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
        <form onSubmit={handleSubmit} className="flex gap-4 flex-wrap">
          <input type="number" min="1" placeholder="Duration (Days)" value={form.DurationDays} onChange={(e) => setForm({ ...form, DurationDays: e.target.value })} required
            className="flex-1 min-w-[150px] px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <select value={form.BusRecorded} onChange={(e) => setForm({ ...form, BusRecorded: e.target.value })} required
            className="flex-1 min-w-[180px] px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">Select Bus</option>
            {buses.map((b) => <option key={b._id} value={b._id}>{b.PlateNumber} - {b.BusType}</option>)}
          </select>
          <select value={form.SpaceUsed} onChange={(e) => setForm({ ...form, SpaceUsed: e.target.value })} required
            className="flex-1 min-w-[180px] px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">Select Space</option>
            {spaces.map((s) => <option key={s._id} value={s._id}>{s.SpaceNumber} - {(s.PriceperDay || 0).toLocaleString()} RWF/day</option>)}
          </select>
          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">Check In</button>
        </form>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-sm text-gray-600">
            <tr>
              <th className="p-3">Date</th>
              <th className="p-3">Bus</th>
              <th className="p-3">Space</th>
              <th className="p-3">Duration</th>
              <th className="p-3">Total</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {records.map((r) => (
              <tr key={r._id} className="hover:bg-gray-50">
                <td className="p-3">{new Date(r.ParkingDate).toLocaleDateString()}</td>
                <td className="p-3">{r.BusRecorded?.PlateNumber || 'N/A'}</td>
                <td className="p-3">{r.SpaceUsed?.SpaceNumber || 'N/A'}</td>
                <td className="p-3">{r.DurationDays} day(s)</td>
                <td className="p-3">{(r.TotalAmount || 0).toLocaleString()} RWF</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${r.PaymentStatus === 'PAID' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {r.PaymentStatus}
                  </span>
                </td>
                <td className="p-3">
                  <button onClick={() => handleDelete(r._id)} className="text-red-500 hover:text-red-700 text-sm">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
