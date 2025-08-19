
import React from 'react';
import { 
  AreaChart, Area, 
  BarChart, Bar,
  XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer,
  Legend
} from 'recharts';
import { 
  ChartContainer, 
  ChartTooltip, 
  ChartTooltipContent
} from '@/components/ui/chart';

// Enhanced data for the chart
const data = [
  { name: 'Jan', sales: 4000, profit: 2400, units: 120 },
  { name: 'Feb', sales: 3000, profit: 1398, units: 90 },
  { name: 'Mar', sales: 5000, profit: 2800, units: 150 },
  { name: 'Apr', sales: 2780, profit: 1908, units: 85 },
  { name: 'May', sales: 1890, profit: 1100, units: 60 },
  { name: 'Jun', sales: 2390, profit: 1400, units: 72 },
];

interface SalesChartProps {
  chartType?: 'area' | 'bar';
}

const SalesChart = ({ chartType = 'area' }: SalesChartProps) => {
  const chartConfig = {
    sales: { 
      color: '#8884d8',
      label: 'Sales ($)'
    },
    profit: { 
      color: '#82ca9d', 
      label: 'Profit ($)'
    },
    units: {
      color: '#ffc658',
      label: 'Units Sold'
    }
  };

  return (
    <div className="h-[300px] w-full">
      <ChartContainer config={chartConfig}>
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'area' ? (
            <AreaChart
              data={data}
              margin={{
                top: 10,
                right: 30,
                left: 0,
                bottom: 0,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <ChartTooltip
                content={<ChartTooltipContent />}
              />
              <Legend />
              <Area 
                type="monotone" 
                dataKey="sales" 
                stroke={chartConfig.sales.color} 
                fill={chartConfig.sales.color} 
                fillOpacity={0.2} 
                name={chartConfig.sales.label}
              />
              <Area 
                type="monotone" 
                dataKey="profit" 
                stroke={chartConfig.profit.color} 
                fill={chartConfig.profit.color} 
                fillOpacity={0.2}
                name={chartConfig.profit.label}
              />
            </AreaChart>
          ) : (
            <BarChart
              data={data}
              margin={{
                top: 10,
                right: 30,
                left: 0,
                bottom: 0,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <ChartTooltip
                content={<ChartTooltipContent />}
              />
              <Legend />
              <Bar 
                dataKey="sales" 
                fill={chartConfig.sales.color}
                name={chartConfig.sales.label}
              />
              <Bar 
                dataKey="profit" 
                fill={chartConfig.profit.color}
                name={chartConfig.profit.label}
              />
              <Bar 
                dataKey="units" 
                fill={chartConfig.units.color}
                name={chartConfig.units.label}
              />
            </BarChart>
          )}
        </ResponsiveContainer>
      </ChartContainer>
    </div>
  );
};

export default SalesChart;
