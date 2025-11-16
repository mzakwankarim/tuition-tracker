
import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, Tooltip as RechartsTooltip } from 'recharts';
import { useTuitionData } from '../context/TuitionDataContext';
import { PaymentStatus } from '../types';
import { Card } from '../components/ui/Card';
import { UsersIcon, ChartPieIcon, BanknotesIcon, ClockIcon } from '../components/Icons';

const Dashboard: React.FC = () => {
  const { sessions } = useTuitionData();

  const overallStats = useMemo(() => {
    let totalStudents = 0;
    let totalFee = 0;
    let totalPaid = 0;
    const paymentCounts = {
      [PaymentStatus.Paid]: 0,
      [PaymentStatus.PartiallyPaid]: 0,
      [PaymentStatus.Unpaid]: 0,
    };

    sessions.forEach(session => {
      session.classes.forEach(c => {
        totalStudents += c.students.length;
        c.students.forEach(s => {
          totalFee += s.totalFee;
          totalPaid += s.paidAmount;
          paymentCounts[s.paymentStatus]++;
        });
      });
    });

    const totalDue = totalFee - totalPaid;
    const completionPercentage = totalFee > 0 ? (totalPaid / totalFee) * 100 : 0;

    return { totalStudents, totalFee, totalPaid, totalDue, paymentCounts, completionPercentage };
  }, [sessions]);

  const latestSessionData = useMemo(() => {
    if (sessions.length === 0) return [];
    const latestSession = sessions[sessions.length - 1];
    return latestSession.classes.map(c => {
      const classStats = {
        name: c.name,
        Paid: 0,
        Unpaid: 0,
        'Partially Paid': 0,
      };
      c.students.forEach(s => {
        classStats[s.paymentStatus]++;
      });
      return classStats;
    });
  }, [sessions]);

  const pieChartData = [
    { name: 'Paid', value: overallStats.paymentCounts.Paid },
    { name: 'Partially Paid', value: overallStats.paymentCounts['Partially Paid'] },
    { name: 'Unpaid', value: overallStats.paymentCounts.Unpaid },
  ];

  const COLORS = {
    [PaymentStatus.Paid]: '#10b981', // emerald-500
    [PaymentStatus.PartiallyPaid]: '#f59e0b', // amber-500
    [PaymentStatus.Unpaid]: '#ef4444', // red-500
  };

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-slate-800">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-sky-100 text-sky-600 mr-4">
              <UsersIcon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Total Students</p>
              <p className="text-2xl font-bold text-slate-800">{overallStats.totalStudents}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-emerald-100 text-emerald-600 mr-4">
                <BanknotesIcon className="h-6 w-6" />
            </div>
            <div>
                <p className="text-sm font-medium text-slate-500">Total Collected</p>
                <p className="text-2xl font-bold text-slate-800">${overallStats.totalPaid.toLocaleString()}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-red-100 text-red-600 mr-4">
              <ClockIcon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Total Due</p>
              <p className="text-2xl font-bold text-slate-800">${overallStats.totalDue.toLocaleString()}</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-amber-100 text-amber-600 mr-4">
              <ChartPieIcon className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Completion</p>
              <p className="text-2xl font-bold text-slate-800">{overallStats.completionPercentage.toFixed(1)}%</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <h2 className="text-lg font-semibold mb-4 text-slate-700">Payment Status by Class (Latest Session)</h2>
          {latestSessionData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={latestSessionData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="Paid" stackId="a" fill={COLORS.Paid} />
                <Bar dataKey="Partially Paid" stackId="a" fill={COLORS['Partially Paid']} />
                <Bar dataKey="Unpaid" stackId="a" fill={COLORS.Unpaid} />
              </BarChart>
            </ResponsiveContainer>
          ) : <p className="text-slate-500 text-center py-10">No data in the latest session to display.</p>}
        </Card>
        <Card>
          <h2 className="text-lg font-semibold mb-4 text-slate-700">Overall Payment Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieChartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {pieChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[entry.name as PaymentStatus]} />
                ))}
              </Pie>
              <RechartsTooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
