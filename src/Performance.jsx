import React, { useState, useEffect } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { db } from "./firebase";
import { collection, getDocs } from "firebase/firestore";

function Performance() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchProjectStatus = async () => {
      try {
        const snapshot = await getDocs(collection(db, "projects"));
        const projects = snapshot.docs.map((doc) => doc.data());

        // Count each status
        const counts = {
          Completed: 0,
          Active: 0,
          Overdue: 0,
        };

        projects.forEach((proj) => {
          if (proj.status === "Complete") counts.Completed += 1;
          else if (proj.status === "Active") counts.Active += 1;
          else if (proj.status === "Overdue") counts.Overdue += 1;
        });

        // Convert to chart format
        const chartData = [
          { name: "Completed", value: counts.Completed },
          { name: "Active", value: counts.Active },
          { name: "Overdue", value: counts.Overdue },
        ];

        setData(chartData);
      } catch (err) {
        console.error("Error fetching project data:", err);
      }
    };

    fetchProjectStatus();
  }, []);

  const COLORS = {
    Completed: "#EDA20A",
    Active: "#6B7184",
    Overdue: "#D83030",
  };

  const CustomLegend = ({ payload }) => {
    return (
      <ul className="flex justify-center gap-6 mt-4">
        {payload.map((entry, index) => (
          <li
            key={`item-${index}`}
            className="flex items-center space-x-1 2xl:space-x-2"
          >
            <span
              className="inline-block w-3 h-3 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="font-aileron text-sm tracking-wide">
              {entry.value}
            </span>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className="px-8 py-4">
      <h1 className="font-gilroy text-2xl font-bold tracking-wider text-[#353330]">
        Performance
      </h1>

      <div className="w-full mt-10 h-80 tracking-wider font-aileron">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius="90%"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[entry.name]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend content={<CustomLegend />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default Performance;
