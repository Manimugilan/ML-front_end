import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer
} from "recharts";

const data = [
  { name: "Compliant", value: 96 },
  { name: "Violation", value: 4 }
];

const COLORS = ["#4caf50", "#f44336"];

export default function ComplianceChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          outerRadius={100}
          label
        >
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  );
}
