"use client";
import {
  ComposedChart, Bar, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from "recharts";

interface VelocityChartProps {
  data: { date: string; sold: number; stock: number }[];
}

export function VelocityChart({ data }: VelocityChartProps) {
  return (
    <ResponsiveContainer width="100%" height={160}>
      <ComposedChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: -20 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
        <XAxis
          dataKey="date"
          tick={{ fontSize: 10, fill: "var(--text-muted)" }}
          tickLine={false}
          axisLine={false}
          interval={6}
        />
        <YAxis
          tick={{ fontSize: 10, fill: "var(--text-muted)" }}
          tickLine={false}
          axisLine={false}
          width={32}
        />
        <Tooltip
          contentStyle={{
            background: "var(--surface-0)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius)",
            fontSize: 12,
            color: "var(--text-primary)",
          }}
          cursor={{ fill: "var(--surface-2)" }}
        />
        <Bar dataKey="sold" name="Units sold" fill="var(--text-accent)" radius={[2, 2, 0, 0]} opacity={0.85} />
        <Line dataKey="stock" name="Stock on hand" stroke="var(--text-success)" strokeWidth={1.5} dot={false} />
      </ComposedChart>
    </ResponsiveContainer>
  );
}
