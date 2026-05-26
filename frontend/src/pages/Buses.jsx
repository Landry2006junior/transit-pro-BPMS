import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function Buses() {
  const [buses, setBuses] = useState([]);
  const [owners, setOwners] = useState([]);
  const [form, setForm] = useState({ PlateNumber: '', BusType: '', Owner: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBuses();
    fetchOwners();
  }, []);

  const fetchBuses = async () => {
    const res = await api.get('/buses');
    setBuses(res.data.data);
  };

  const fetchOwners = async () => {
    const res = await api.get('/owners');
    setOwners(res.data.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/buses', form);
      setForm({ PlateNumber: '', BusType: '', Owner: '' });
      fetchBuses();
    } catch (err) {
      setError(err.response?.data?.message || 'error saving bus');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this bus?')) return;
    await api.delete(`/buses/${id}`);
    fetchBuses();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Manage Buses</h1>
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Register Bus</h2>
        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
        <form onSubmit={handleSubmit} className="flex gap-4 flex-wrap">
          <input placeholder="Plate Number" value={form.PlateNumber} onChange={(e) => setForm({ ...form, PlateNumber: e.target.value })} required
            className="flex-1 min-w-[180px] px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input placeholder="Bus Type" value={form.BusType} onChange={(e) => setForm({ ...form, BusType: e.target.value })} required
            className="flex-1 min-w-[180px] px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <select value={form.Owner} onChange={(e) => setForm({ ...form, Owner: e.target.value })} required
            className="flex-1 min-w-[180px] px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">Select Owner</option>
            {owners.map((o) => <option key={o._id} value={o._id}>{o.ownerName}</option>)}
          </select>
          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">Save</button>
        </form>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-sm text-gray-600">
            <tr>
              <th className="p-3">Plate Number</th>
              <th className="p-3">Type</th>
              <th className="p-3">Owner</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {buses.map((b) => (
              <tr key={b._id} className="hover:bg-gray-50">
                <td className="p-3">{b.PlateNumber}</td>
                <td className="p-3">{b.BusType}</td>
                <td className="p-3">{b.Owner?.ownerName || 'N/A'}</td>
                <td className="p-3">
                  <button onClick={() => handleDelete(b._id)} className="text-red-500 hover:text-red-700 text-sm">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
