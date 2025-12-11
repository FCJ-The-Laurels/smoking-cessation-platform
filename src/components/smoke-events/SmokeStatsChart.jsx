import React from 'react';
import { Box, Typography, Card, CardContent, Skeleton } from '@mui/material';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

/**
 * Smoke Stats Chart Component
 *
 * Displays smoke event statistics as a line chart
 *
 * @param {Object} props
 * @param {Object} props.stats - Statistics data
 * @param {boolean} props.isLoading - Loading state
 * @param {string} props.period - Period (WEEK | MONTH | ALL)
 */
export function SmokeStatsChart({ stats, isLoading, period }) {
  if (isLoading) {
    return (
      <Card>
        <CardContent>
          <Skeleton variant="rectangular" height={300} />
        </CardContent>
      </Card>
    );
  }

  if (!stats || !stats.dailyBreakdown || stats.dailyBreakdown.length === 0) {
    return (
      <Card>
        <CardContent>
          <Typography color="text.secondary">
            Chưa có dữ liệu thống kê
          </Typography>
        </CardContent>
      </Card>
    );
  }

  const { dailyBreakdown } = stats;

  // Prepare chart data
  const labels = dailyBreakdown.map((day) => {
    const date = new Date(day.date);
    return date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
    });
  });

  const smokeData = dailyBreakdown.map((day) => day.smokeEvents || 0);
  const urgeData = dailyBreakdown.map((day) => day.urges || 0);

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Sự kiện hút thuốc',
        data: smokeData,
        borderColor: '#f44336',
        backgroundColor: 'rgba(244, 67, 54, 0.1)',
        tension: 0.4,
      },
      {
        label: 'Cơn thèm đã kháng cự',
        data: urgeData,
        borderColor: '#4caf50',
        backgroundColor: 'rgba(76, 175, 80, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    aspectRatio: 2,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: `Thống kê ${period === 'WEEK' ? 'tuần' : period === 'MONTH' ? 'tháng' : 'tất cả'}`,
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            return `${context.dataset.label}: ${context.parsed.y} sự kiện`;
          },
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  return (
    <Card>
      <CardContent>
        {/* Summary Stats */}
        <Box display="flex" gap={3} mb={3}>
          <Box>
            <Typography variant="h4" color="error" className="font-bold">
              {stats.totalSmokeEvents || 0}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Sự kiện hút thuốc
            </Typography>
          </Box>
          <Box>
            <Typography variant="h4" color="success.main" className="font-bold">
              {stats.totalUrges || 0}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Cơn thèm đã kháng cự
            </Typography>
          </Box>
          {stats.totalPuffs > 0 && (
            <Box>
              <Typography variant="h4" className="font-bold">
                {stats.totalPuffs}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Tổng số điếu
              </Typography>
            </Box>
          )}
        </Box>

        {/* Chart */}
        <Line data={chartData} options={options} />

        {/* Common Triggers */}
        {stats.commonTriggers && stats.commonTriggers.length > 0 && (
          <Box mt={3}>
            <Typography variant="subtitle2" className="font-semibold" mb={1}>
              Nguyên nhân phổ biến:
            </Typography>
            <Box display="flex" flexWrap="wrap" gap={1}>
              {stats.commonTriggers.map((trigger, index) => (
                <Box
                  key={index}
                  sx={{
                    px: 2,
                    py: 0.5,
                    borderRadius: 2,
                    backgroundColor: '#f5f5f5',
                  }}
                >
                  <Typography variant="body2">
                    {trigger.trigger}: {trigger.count} lần
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}

export default SmokeStatsChart;
