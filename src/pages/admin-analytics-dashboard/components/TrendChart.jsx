import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TrendChart = ({ title, type = 'line', data, dataKey, color = 'var(--color-primary)' }) => {
  const [chartType, setChartType] = useState(type);
  const [timeRange, setTimeRange] = useState('30d');

  const timeRanges = [
    { value: '7d', label: '7 Days' },
    { value: '30d', label: '30 Days' },
    { value: '90d', label: '90 Days' },
    { value: '1y', label: '1 Year' }
  ];

  const chartTypes = [
    { value: 'line', label: 'Line', icon: 'TrendingUp' },
    { value: 'bar', label: 'Bar', icon: 'BarChart3' },
    { value: 'pie', label: 'Pie', icon: 'PieChart' }
  ];

  const colors = ['#6B73FF', '#9C88FF', '#FF6B9D', '#38A169', '#D69E2E', '#E53E3E'];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      return (
        <div className="bg-card border border-border rounded-soft p-3 shadow-soft-2">
          <p className="font-medium text-foreground">{`${label}`}</p>
          {payload?.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry?.color }}>
              {`${entry?.dataKey}: ${entry?.value}`}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const renderChart = () => {
    switch (chartType) {
      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="name" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey={dataKey} fill={color} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        );
      
      case 'pie':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100)?.toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey={dataKey}
              >
                {data?.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors?.[index % colors?.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        );
      
      default:
        return (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="name" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey={dataKey} 
                stroke={color} 
                strokeWidth={3}
                dot={{ fill: color, strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: color, strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        );
    }
  };

  return (
    <div className="conversation-card bg-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-heading font-semibold text-lg text-foreground">
          {title}
        </h3>
        <div className="flex items-center space-x-2">
          {/* Time Range Selector */}
          <div className="flex space-x-1">
            {timeRanges?.map((range) => (
              <Button
                key={range?.value}
                variant={timeRange === range?.value ? "default" : "ghost"}
                size="sm"
                onClick={() => setTimeRange(range?.value)}
              >
                {range?.label}
              </Button>
            ))}
          </div>
          
          {/* Chart Type Selector */}
          <div className="flex space-x-1 ml-4">
            {chartTypes?.map((type) => (
              <Button
                key={type?.value}
                variant={chartType === type?.value ? "default" : "ghost"}
                size="sm"
                onClick={() => setChartType(type?.value)}
                iconName={type?.icon}
                iconSize={16}
                title={type?.label}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="w-full">
        {renderChart()}
      </div>
      {/* Chart Insights */}
      <div className="mt-4 p-4 bg-muted/50 rounded-soft">
        <div className="flex items-start space-x-3">
          <Icon name="Lightbulb" size={16} color="var(--color-warning)" />
          <div>
            <h4 className="font-medium text-sm text-foreground mb-1">Key Insights</h4>
            <p className="text-xs text-muted-foreground">
              {chartType === 'line' && "Trend analysis shows patterns over time periods"}
              {chartType === 'bar' && "Comparative analysis across different categories"}
              {chartType === 'pie' && "Distribution breakdown showing relative proportions"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrendChart;