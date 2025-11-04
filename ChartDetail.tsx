import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ArrowLeft, Download, Filter, Calendar } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

interface ChartDetailProps {
  onBack: () => void;
}

export function ChartDetail({ onBack }: ChartDetailProps) {
  const [dateRange, setDateRange] = useState('last-30-days');
  const [chartType, setChartType] = useState('appointments');

  // Sample data for charts
  const appointmentData = [
    { name: 'Week 1', appointments: 45, completed: 42 },
    { name: 'Week 2', appointments: 52, completed: 48 },
    { name: 'Week 3', appointments: 38, completed: 35 },
    { name: 'Week 4', appointments: 61, completed: 58 },
  ];

  const prescriptionData = [
    { name: 'Mon', prescriptions: 12 },
    { name: 'Tue', prescriptions: 19 },
    { name: 'Wed', prescriptions: 15 },
    { name: 'Thu', prescriptions: 22 },
    { name: 'Fri', prescriptions: 18 },
    { name: 'Sat', prescriptions: 8 },
    { name: 'Sun', prescriptions: 5 },
  ];

  const userDistributionData = [
    { name: 'Patients', value: 156, color: '#3B82F6' },
    { name: 'Physicians', value: 12, color: '#10B981' },
    { name: 'Nurses', value: 8, color: '#F59E0B' },
    { name: 'Admins', value: 3, color: '#EF4444' },
  ];

  const patientAgeData = [
    { name: '18-25', count: 23 },
    { name: '26-35', count: 45 },
    { name: '36-45', count: 38 },
    { name: '46-55', count: 32 },
    { name: '56-65', count: 28 },
    { name: '65+', count: 19 },
  ];

  const renderMainChart = () => {
    switch (chartType) {
      case 'appointments':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={appointmentData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="appointments" stroke="#3B82F6" strokeWidth={3} />
              <Line type="monotone" dataKey="completed" stroke="#10B981" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        );
      case 'prescriptions':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={prescriptionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="prescriptions" fill="#8B5CF6" />
            </BarChart>
          </ResponsiveContainer>
        );
      case 'users':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={userDistributionData}
                cx="50%"
                cy="50%"
                outerRadius={120}
                dataKey="value"
                label={({ name, value }) => `${name}: ${value}`}
              >
                {userDistributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        );
      default:
        return null;
    }
  };

  const getChartTitle = () => {
    switch (chartType) {
      case 'appointments':
        return 'Appointment Trends';
      case 'prescriptions':
        return 'Daily Prescription Volume';
      case 'users':
        return 'User Distribution';
      default:
        return 'Analytics';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" onClick={onBack}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
            <h1 className="text-2xl font-semibold text-gray-900">Analytics & Reports</h1>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-medium">Date Range:</span>
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="last-7-days">Last 7 days</SelectItem>
                <SelectItem value="last-30-days">Last 30 days</SelectItem>
                <SelectItem value="last-90-days">Last 90 days</SelectItem>
                <SelectItem value="last-year">Last year</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium">Chart Type:</span>
            <Select value={chartType} onValueChange={setChartType}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="appointments">Appointments</SelectItem>
                <SelectItem value="prescriptions">Prescriptions</SelectItem>
                <SelectItem value="users">User Distribution</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6 space-y-6">
        {/* Main Chart */}
        <Card>
          <CardHeader>
            <CardTitle>{getChartTitle()}</CardTitle>
          </CardHeader>
          <CardContent>
            {renderMainChart()}
          </CardContent>
        </Card>

        {/* Secondary Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Patient Demographics */}
          <Card>
            <CardHeader>
              <CardTitle>Patient Age Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={patientAgeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#F59E0B" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Key Metrics */}
          <Card>
            <CardHeader>
              <CardTitle>Key Performance Indicators</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-sm font-medium text-blue-600">Avg Wait Time</p>
                  <p className="text-2xl font-bold text-blue-800">12 min</p>
                  <p className="text-xs text-blue-600">↓ 3 min from last month</p>
                </div>
                <div className="bg-green-50 p-4 rounded-lg">
                  <p className="text-sm font-medium text-green-600">Patient Satisfaction</p>
                  <p className="text-2xl font-bold text-green-800">4.8/5</p>
                  <p className="text-xs text-green-600">↑ 0.2 from last month</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <p className="text-sm font-medium text-purple-600">Completion Rate</p>
                  <p className="text-2xl font-bold text-purple-800">94%</p>
                  <p className="text-xs text-purple-600">↑ 2% from last month</p>
                </div>
                <div className="bg-orange-50 p-4 rounded-lg">
                  <p className="text-sm font-medium text-orange-600">No-show Rate</p>
                  <p className="text-2xl font-bold text-orange-800">6%</p>
                  <p className="text-xs text-orange-600">↓ 1% from last month</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Data Table */}
        <Card>
          <CardHeader>
            <CardTitle>System Activity Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left p-2">Metric</th>
                    <th className="text-left p-2">Today</th>
                    <th className="text-left p-2">This Week</th>
                    <th className="text-left p-2">This Month</th>
                    <th className="text-left p-2">Change</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="p-2 font-medium">New Patient Registrations</td>
                    <td className="p-2">8</td>
                    <td className="p-2">42</td>
                    <td className="p-2">156</td>
                    <td className="p-2 text-green-600">+12%</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-2 font-medium">Video Consultations</td>
                    <td className="p-2">23</td>
                    <td className="p-2">145</td>
                    <td className="p-2">542</td>
                    <td className="p-2 text-green-600">+18%</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-2 font-medium">Prescriptions Issued</td>
                    <td className="p-2">31</td>
                    <td className="p-2">198</td>
                    <td className="p-2">723</td>
                    <td className="p-2 text-green-600">+8%</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-2 font-medium">Lab Orders</td>
                    <td className="p-2">12</td>
                    <td className="p-2">78</td>
                    <td className="p-2">298</td>
                    <td className="p-2 text-green-600">+15%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}