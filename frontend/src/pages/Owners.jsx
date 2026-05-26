import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function Owners() {
  const [owners, setOwners] = useState([]);
  const [form, setForm] = useState({ ownerName: '', ownerPhone: '' });
  const [error, setError] = useState('');

  useEffect(() => { fetchOwners(); }, []);

  const fetchOwners = async () => {
    const res = await api.get('/owners');
    setOwners(res.data.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/owners', form);
      setForm({ ownerName: '', ownerPhone: '' });
      fetchOwners();
    } catch (err) {
      setError(err.response?.data?.message || 'error saving owner');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this owner?')) return;
    await api.delete(`/owners/${id}`);
    fetchOwners();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Manage Owners</h1>
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Register Owner</h2>
        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
        <form onSubmit={handleSubmit} className="flex gap-4 flex-wrap">
          <input placeholder="Owner Name" value={form.ownerName} onChange={(e) => setForm({ ...form, ownerName: e.target.value })} required
            className="flex-1 min-w-[200px] px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <input placeholder="Phone (078xxxxxxx)" value={form.ownerPhone} onChange={(e) => setForm({ ...form, ownerPhone: e.target.value })} required
            className="flex-1 min-w-[200px] px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">Save</button>
        </form>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-sm text-gray-600">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Phone</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {owners.map((o) => (
              <tr key={o._id} className="hover:bg-gray-50">
                <td className="p-3">{o.ownerName}</td>
                <td className="p-3">{o.ownerPhone}</td>
                <td className="p-3">
                  <button onClick={() => handleDelete(o._id)} className="text-red-500 hover:text-red-700 text-sm">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
