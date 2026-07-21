import { useState } from 'react';
import { motion } from 'motion/react';
import {
  TrendingUp,
  TrendingDown,
  Activity,
  Leaf,
  AlertTriangle,
  CheckCircle,
  BarChart3,
  PieChart,
  Calendar,
} from 'lucide-react';
import { BarChart, Bar, PieChart as RePieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export function Dashboard() {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('week');

  // Mock data for dashboard - different data sets based on time range
  const weeklyData = [
    { period: 'Week 1', healthy: 12, diseased: 3, total: 15 },
    { period: 'Week 2', healthy: 15, diseased: 4, total: 19 },
    { period: 'Week 3', healthy: 18, diseased: 2, total: 20 },
    { period: 'Week 4', healthy: 14, diseased: 5, total: 19 },
  ];

  const monthlyData = [
    { period: 'Jan', healthy: 45, diseased: 12, total: 57 },
    { period: 'Feb', healthy: 52, diseased: 15, total: 67 },
    { period: 'Mar', healthy: 48, diseased: 18, total: 66 },
    { period: 'Apr', healthy: 61, diseased: 10, total: 71 },
    { period: 'May', healthy: 55, diseased: 14, total: 69 },
    { period: 'Jun', healthy: 67, diseased: 8, total: 75 },
  ];

  const yearlyData = [
    { period: '2022', healthy: 450, diseased: 120, total: 570 },
    { period: '2023', healthy: 580, diseased: 95, total: 675 },
    { period: '2024', healthy: 620, diseased: 85, total: 705 },
    { period: '2025', healthy: 710, diseased: 75, total: 785 },
    { period: '2026', healthy: 328, diseased: 42, total: 370 },
  ];

  // Select data based on time range
  const analysisData = 
    timeRange === 'week' ? weeklyData :
    timeRange === 'month' ? monthlyData :
    yearlyData;

  const diseaseDistribution = [
    { name: 'Healthy Plants', value: 328, color: '#22c55e' },
    { name: 'Late Blight', value: 42, color: '#ef4444' },
    { name: 'Early Blight', value: 28, color: '#f97316' },
    { name: 'Rust', value: 18, color: '#eab308' },
    { name: 'Bacterial Spot', value: 12, color: '#a855f7' },
    { name: 'Others', value: 15, color: '#6b7280' },
  ];

  const waterStressData = [
    { name: 'Optimal', value: 65, color: '#22c55e' },
    { name: 'Under-watered', value: 22, color: '#f97316' },
    { name: 'Over-watered', value: 13, color: '#3b82f6' },
  ];

  const recentAnalyses = [
    { id: 1, date: '2026-04-18', plant: 'Tomato', disease: 'Late Blight', severity: 'High', confidence: 94 },
    { id: 2, date: '2026-04-18', plant: 'Potato', disease: 'Healthy Plant', severity: 'Low', confidence: 96 },
    { id: 3, date: '2026-04-17', plant: 'Pepper', disease: 'Bacterial Spot', severity: 'Moderate', confidence: 89 },
    { id: 4, date: '2026-04-17', plant: 'Corn', disease: 'Common Rust', severity: 'Moderate', confidence: 91 },
    { id: 5, date: '2026-04-16', plant: 'Wheat', disease: 'Leaf Rust', severity: 'High', confidence: 88 },
  ];

  const stats = [
    {
      label: 'Total Analyses',
      value: '443',
      change: '+12.5%',
      trend: 'up',
      icon: Activity,
      color: 'blue',
    },
    {
      label: 'Healthy Plants',
      value: '328',
      change: '+8.2%',
      trend: 'up',
      icon: CheckCircle,
      color: 'green',
    },
    {
      label: 'Diseases Detected',
      value: '115',
      change: '-5.3%',
      trend: 'down',
      icon: AlertTriangle,
      color: 'red',
    },
    {
      label: 'Avg Confidence',
      value: '92.4%',
      change: '+2.1%',
      trend: 'up',
      icon: BarChart3,
      color: 'purple',
    },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'High':
      case 'Critical':
        return 'text-red-600 bg-red-100';
      case 'Moderate':
        return 'text-orange-600 bg-orange-100';
      default:
        return 'text-green-600 bg-green-100';
    }
  };

  return (
    <div 
      className="min-h-[calc(100vh-4rem)] relative"
      style={{
        backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.97), rgba(255, 255, 255, 0.95)), url(https://images.unsplash.com/photo-1666015212938-b96bb465f5b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjBkYXNoYm9hcmQlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3NjY3NTU1M3ww&ixlib=rb-4.1.0&q=80&w=1080)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Monitoring Dashboard</h1>
            <p className="text-gray-600">Real-time insights and analytics for plant health</p>
          </div>
          <div className="flex gap-2 bg-white rounded-lg p-1 shadow-lg border-2 border-gray-200">
            {(['week', 'month', 'year'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 rounded-md font-medium transition-all ${
                  timeRange === range
                    ? 'bg-green-500 text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {range.charAt(0).toUpperCase() + range.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-xl p-6 border-2 border-gray-100"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-${stat.color}-500 to-${stat.color}-600 flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className={`flex items-center gap-1 text-sm font-semibold ${
                  stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                  {stat.change}
                </div>
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-800 mb-1">{stat.value}</p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Analysis Trend */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-xl p-6 border-2 border-gray-100"
          >
            <div className="flex items-center gap-2 mb-6">
              <BarChart3 className="w-6 h-6 text-blue-600" />
              <h3 className="text-xl font-bold text-gray-800">Analysis Trends</h3>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={analysisData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="period" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="healthy" stroke="#22c55e" strokeWidth={2} />
                <Line type="monotone" dataKey="diseased" stroke="#ef4444" strokeWidth={2} />
                <Line type="monotone" dataKey="total" stroke="#3b82f6" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Disease Distribution */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-2xl shadow-xl p-6 border-2 border-gray-100"
          >
            <div className="flex items-center gap-2 mb-6">
              <PieChart className="w-6 h-6 text-purple-600" />
              <h3 className="text-xl font-bold text-gray-800">Disease Distribution</h3>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <RePieChart>
                <Pie
                  data={diseaseDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {diseaseDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </RePieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Water Stress & Recent Analyses */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Water Stress Analysis */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-xl p-6 border-2 border-gray-100"
          >
            <div className="flex items-center gap-2 mb-6">
              <Leaf className="w-6 h-6 text-green-600" />
              <h3 className="text-xl font-bold text-gray-800">Water Stress</h3>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={waterStressData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#22c55e">
                  {waterStressData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Recent Analyses */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2 bg-white rounded-2xl shadow-xl p-6 border-2 border-gray-100"
          >
            <div className="flex items-center gap-2 mb-6">
              <Calendar className="w-6 h-6 text-orange-600" />
              <h3 className="text-xl font-bold text-gray-800">Recent Analyses</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Date</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Plant</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Diagnosis</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Severity</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Confidence</th>
                  </tr>
                </thead>
                <tbody>
                  {recentAnalyses.map((analysis) => (
                    <tr key={analysis.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm text-gray-600">{analysis.date}</td>
                      <td className="py-3 px-4 text-sm font-medium text-gray-800">{analysis.plant}</td>
                      <td className="py-3 px-4 text-sm text-gray-700">{analysis.disease}</td>
                      <td className="py-3 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getSeverityColor(analysis.severity)}`}>
                          {analysis.severity}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm font-semibold text-green-600">{analysis.confidence}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}