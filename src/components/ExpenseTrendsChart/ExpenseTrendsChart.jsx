import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ backgroundColor: '#1a1a2e', padding: '10px', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px' }}>
        <p style={{ margin: 0, color: '#fff' }}>{`${payload[0].payload.name}: $${payload[0].value.toFixed(2)}`}</p>
      </div>
    );
  }
  return null;
};

const ExpenseTrendsChart = ({ expenses }) => {
  // Aggregate expenses by category
  const dataMap = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + Number(expense.price);
    return acc;
  }, {});

  const data = Object.keys(dataMap).map(key => ({
    name: key,
    value: dataMap[key]
  })).sort((a, b) => b.value - a.value); // Sort descending

  return (
    <div style={{ width: '100%', height: 300 }}>
      {data.length === 0 ? (
        <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: 'rgba(255,255,255,0.5)', fontStyle: 'italic' }}>
          No data for trends.
        </div>
      ) : (
        <ResponsiveContainer>
          <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <XAxis type="number" hide />
            <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fill: '#fff' }} width={100} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.05)' }} />
            <Bar dataKey="value" fill="#00f2fe" radius={[0, 4, 4, 0]} barSize={24} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};

export default ExpenseTrendsChart;
