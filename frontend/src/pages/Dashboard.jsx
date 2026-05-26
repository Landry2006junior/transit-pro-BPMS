import { useState, useEffect } from 'react';
import api from '../api/axios';

export default function Dashboard() {
  const [stats, setStats] = useState({ spaces: 0, available: 0, occupied: 0, records: 0, payments: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [spacesRes, recordsRes, paymentsRes] = await Promise.all([
          api.get('/spaces'),
          api.get('/parkingrecords'),
          api.get('/payments'),
        ]);
        const spaces = spacesRes.data.data;
        setStats({
          spaces: spaces.length,
          available: spaces.filter((s) => s.Status === 'AVAILABLE').length,
          occupied: spaces.filter((s) => s.Status === 'OCCUPIED').length,
          records: recordsRes.data.data.length,
          payments: paymentsRes.data.data.length,
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  const cards = [
    { label: 'Total Spaces', value: stats.spaces, color: 'bg-blue-500' },
    { label: 'Available', value: stats.available, color: 'bg-green-500' },
    { label: 'Occupied', value: stats.occupied, color: 'bg-orange-500' },
    { label: 'Parking Records', value: stats.records, color: 'bg-purple-500' },
    { label: 'Payments', value: stats.payments, color: 'bg-teal-500' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {cards.map((card) => (
          <div key={card.label} className="bg-white rounded-lg shadow p-4">
            <div className={`w-3 h-3 rounded-full ${card.color} mb-2`}></div>
            <p className="text-gray-500 text-sm">{card.label}</p>
            <p className="text-2xl font-bold">{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
