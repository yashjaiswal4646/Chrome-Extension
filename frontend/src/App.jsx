import { useEffect, useState } from 'react';
import axios from 'axios';

export default function App() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/reports')
      .then(res => setReports(res.data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Daily Productivity Report</h1>
      {reports.map((r, i) => (
        <p key={i}>{r.website} - {Math.round(r.timeSpent / 1000)} sec</p>
      ))}
    </div>
  );
}