import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function Spaces() {
  const [spaces, setSpaces] = useState([]);
  const [form, setForm] = useState({ SpaceNumber: '', Location: '', PriceperDay: '' });
  const [error, setError] = useState('');

  useEffect(() => { fetchSpaces(); }, []);

  const fetchSpaces = async () => {
    const res = await api.get('/spaces');
    setSpaces(res.data.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/spaces', { ...form, PriceperDay: Number(form.PriceperDay) });
      setForm({ SpaceNumber: '', Location: '', PriceperDay: '' });
      fetchSpaces();
    } catch (err) {
      setError(err.response?.data?.message || 'error saving space');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this space?')) return;
    await api.delete(`/spaces/${id}`);
    fetchSpaces();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Manage Parking Spaces</h1>
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Add Parking Space</h2>
        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
        <form onSubmit={handleSubmit} className="flex gap-4 flex-wrap">
          <input placeholder="Space Number" value={form.SpaceNumber} onChange={(e) => setForm({ ...form, SpaceNumber: e.target.value })} required
            className="flex-1 min-w-[150px] px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input placeholder="Location" value={form.Location} onChange={(e) => setForm({ ...form, Location: e.target.value })} required
            className="flex-1 min-w-[150px] px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input type="number" placeholder="Price per Day (RWF)" value={form.PriceperDay} onChange={(e) => setForm({ ...form, PriceperDay: e.target.value })} required
            className="flex-1 min-w-[180px] px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">Save</button>
        </form>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-sm text-gray-600">
            <tr>
              <th className="p-3">Space #</th>
              <th className="p-3">Location</th>
              <th className="p-3">Price/Day</th>
              <th className="p-3">Status</th>
              <th className="p-3">Bus Parked</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {spaces.map((s) => (
              <tr key={s._id} className="hover:bg-gray-50">
                <td className="p-3 font-medium">{s.SpaceNumber}</td>
                <td className="p-3">{s.Location}</td>
                <td className="p-3">{(s.PriceperDay || 0).toLocaleString()} RWF</td>
                <td className="p-3">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${s.Status === 'AVAILABLE' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                    {s.Status}
                  </span>
                </td>
                <td className="p-3">{s.BusParked?.PlateNumber || '-'}</td>
                <td className="p-3">
                  <button onClick={() => handleDelete(s._id)} className="text-red-500 hover:text-red-700 text-sm">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
