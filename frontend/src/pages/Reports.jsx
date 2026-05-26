import { useState } from 'react';
import api from '../api/axios';

export default function Reports() {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [report, setReport] = useState(null);
  const [receiptId, setReceiptId] = useState('');
  const [receipt, setReceipt] = useState(null);
  const [error, setError] = useState('');

  const generateDailyReport = async () => {
    setError('');
    setReceipt(null);
    try {
      const res = await api.get(`/payments/dailyreport?date=${date}`);
      setReport(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'error generating report');
    }
  };

  const fetchReceipt = async () => {
    setError('');
    setReport(null);
    if (!receiptId) return;
    try {
      const res = await api.get(`/payments/receipt/${receiptId}`);
      setReceipt(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'error fetching receipt');
    }
  };

  const handlePrint = () => window.print();

  const formatRWF = (amount) => `${(amount || 0).toLocaleString()} RWF`;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Reports</h1>
      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Daily Parking Income Report</h2>
          <div className="flex gap-4 mb-4">
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
              className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <button onClick={generateDailyReport} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition no-print">Generate</button>
          </div>
          {report && (
            <div>
              <div className="flex justify-between items-center mb-3">
                <p className="text-sm text-gray-500">Date: {new Date(report.date).toLocaleDateString()}</p>
                <button onClick={handlePrint} className="flex items-center gap-2 px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition no-print">Print Report</button>
              </div>
              <p className="text-xl font-bold mb-3">Total Revenue: {formatRWF(report.totalRevenue)}</p>
              <p className="text-sm text-gray-500 mb-3">Transactions: {report.count}</p>
              {report.payments.length > 0 ? (
                <table className="w-full text-left text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="p-2">Bus</th>
                      <th className="p-2">Space</th>
                      <th className="p-2">Received By</th>
                      <th className="p-2">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {report.payments.map((p) => (
                      <tr key={p._id}>
                        <td className="p-2">{p.ParkingRecord?.BusRecorded?.PlateNumber || 'N/A'}</td>
                        <td className="p-2">{p.ParkingRecord?.SpaceUsed?.SpaceNumber || 'N/A'}</td>
                        <td className="p-2">{p.receivedBy}</td>
                        <td className="p-2">{formatRWF(p.ParkingRecord?.TotalAmount)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="text-gray-400 text-sm">No payments recorded for this date.</p>
              )}
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Parking Receipt</h2>
          <div className="flex gap-4 mb-4">
            <input placeholder="Enter Payment ID" value={receiptId} onChange={(e) => setReceiptId(e.target.value)}
              className="flex-1 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <button onClick={fetchReceipt} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition no-print">Fetch</button>
          </div>
          {receipt && (
            <div className="border rounded-lg p-4">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-bold text-lg">Parking Receipt</h3>
                <button onClick={handlePrint} className="flex items-center gap-2 px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition no-print">Print Receipt</button>
              </div>
              <div className="text-sm space-y-2 border-t pt-3">
                <p><strong>Receipt #:</strong> {receipt._id}</p>
                <p><strong>Date:</strong> {new Date(receipt.paymentDate).toLocaleString()}</p>
                <p><strong>Received By:</strong> {receipt.receivedBy}</p>
                <hr className="my-2" />
                <p><strong>Bus Plate:</strong> {receipt.ParkingRecord?.BusRecorded?.PlateNumber || 'N/A'}</p>
                <p><strong>Bus Type:</strong> {receipt.ParkingRecord?.BusRecorded?.BusType || 'N/A'}</p>
                <p><strong>Space:</strong> {receipt.ParkingRecord?.SpaceUsed?.SpaceNumber || 'N/A'}</p>
                <p><strong>Duration:</strong> {receipt.ParkingRecord?.DurationDays || 0} day(s)</p>
                <p className="text-lg font-bold mt-2">Total: {formatRWF(receipt.ParkingRecord?.TotalAmount)}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
