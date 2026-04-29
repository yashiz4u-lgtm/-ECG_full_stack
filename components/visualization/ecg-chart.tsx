'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ECGChartProps {
  data: number[];
  title?: string;
}

export function ECGChart({ data, title }: ECGChartProps) {
  // Convert array to chart data format
  const chartData = data.map((value, index) => ({
    index,
    value: parseFloat(value.toFixed(3)),
  }));

  return (
    <div className="w-full h-full flex flex-col gap-3">
      {title && <h3 className="text-lg font-semibold text-foreground">{title}</h3>}
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
          <XAxis
            dataKey="index"
            stroke="var(--muted-foreground)"
            style={{ fontSize: '12px' }}
            type="number"
            domain={[0, data.length - 1]}
          />
          <YAxis stroke="var(--muted-foreground)" style={{ fontSize: '12px' }} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--card)',
              border: `1px solid var(--border)`,
              borderRadius: '8px',
            }}
            labelStyle={{ color: 'var(--foreground)' }}
          />
          <Line
            type="linear"
            dataKey="value"
            stroke="var(--primary)"
            dot={false}
            strokeWidth={2}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
