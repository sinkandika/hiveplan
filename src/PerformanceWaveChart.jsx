import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

export default function PerformanceWaveChart() {
  const data = [
    { day: "Mon", completed: 5, inProgress: 3, overdue: 1 },
    { day: "Tue", completed: 7, inProgress: 2, overdue: 0 },
    { day: "Wed", completed: 6, inProgress: 4, overdue: 2 },
    { day: "Thu", completed: 8, inProgress: 1, overdue: 1 },
    { day: "Fri", completed: 4, inProgress: 5, overdue: 2 },
  ];

    const COLORS = {
    "Completed Tasks": "#EDA20A", // Yellow
    "In Progress": "#6B7184",     // Grey
    "Overdue": "#D83030",         // Red
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow">
      <h2 className="text-lg font-semibold mb-4">Performance</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="completed" stroke="#4ade80" />
          <Line type="monotone" dataKey="inProgress" stroke="#60a5fa" />
          <Line type="monotone" dataKey="overdue" stroke="#f87171" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
