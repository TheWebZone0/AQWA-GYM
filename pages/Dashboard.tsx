import React, { useState } from 'react';
import { useGym } from '../context/GymContext';
import { generateGymReport } from '../services/geminiService';
import { Users, CreditCard, UserPlus, AlertCircle, TrendingUp, Sparkles, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export const Dashboard = () => {
  const { members, subscriptions, t, language } = useGym();
  const [aiReport, setAiReport] = useState<string | null>(null);
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  // Calculate stats
  const activeSubs = subscriptions.filter(s => s.status === 'Active').length;
  const expiredSubs = subscriptions.filter(s => s.status === 'Expired').length;
  const totalRevenue = subscriptions.reduce((acc, curr) => acc + curr.cost, 0);
  const menCount = members.filter(m => m.gender === 'Male').length;
  const womenCount = members.filter(m => m.gender === 'Female').length;

  const stats = {
    totalMembers: members.length,
    activeSubscriptions: activeSubs,
    expiredSubscriptions: expiredSubs,
    revenue: totalRevenue,
    menCount,
    womenCount
  };

  const handleAiInsight = async () => {
    setIsLoadingAi(true);
    const report = await generateGymReport(stats, []);
    setAiReport(report);
    setIsLoadingAi(false);
  };

  // Chart Data
  const genderData = [
    { name: t('male'), value: menCount, color: '#3b82f6' },
    { name: t('female'), value: womenCount, color: '#ec4899' },
  ];

  const revenueData = [
    { name: 'Jan', revenue: 4000 },
    { name: 'Feb', revenue: 3000 },
    { name: 'Mar', revenue: 2000 },
    { name: 'Apr', revenue: 2780 },
    { name: 'May', revenue: 1890 },
    { name: 'Jun', revenue: 2390 },
    { name: 'Jul', revenue: 3490 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">{t('dashboard')}</h2>
          <p className="text-slate-500 dark:text-slate-400">Welcome back, Administrator.</p>
        </div>
        <button 
          onClick={handleAiInsight}
          disabled={isLoadingAi}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow-md transition-colors disabled:opacity-50"
        >
          <Sparkles size={18} />
          {isLoadingAi ? t('loading') : t('generateReport')}
        </button>
      </div>

      {/* AI Insight Section */}
      {aiReport && (
        <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800 rounded-xl p-6 animate-fade-in-up">
           <div className="flex items-center gap-2 mb-2 text-indigo-700 dark:text-indigo-300 font-bold">
              <Sparkles size={20} />
              {t('aiInsights')}
           </div>
           <p className="text-slate-700 dark:text-slate-200 leading-relaxed">{aiReport}</p>
        </div>
      )}

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={Users} label={t('totalMembers')} value={members.length} color="bg-blue-500" />
        <StatCard icon={Activity} label={t('activeSubs')} value={activeSubs} color="bg-green-500" />
        <StatCard icon={AlertCircle} label={t('expiredSubs')} value={expiredSubs} color="bg-red-500" />
        <StatCard icon={CreditCard} label={t('revenue')} value={`$${totalRevenue.toLocaleString()}`} color="bg-purple-500" />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
          <h3 className="text-lg font-bold mb-6 text-slate-800 dark:text-white flex items-center gap-2">
            <TrendingUp size={20} className="text-primary-500" />
            Monthly Revenue
          </h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                  cursor={{ fill: 'transparent' }}
                />
                <Bar dataKey="revenue" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
          <h3 className="text-lg font-bold mb-6 text-slate-800 dark:text-white flex items-center gap-2">
            <Users size={20} className="text-primary-500" />
            Demographics
          </h3>
          <div className="h-64 w-full flex items-center justify-center">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={genderData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {genderData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
             </ResponsiveContainer>
             <div className="absolute flex flex-col items-center justify-center pointer-events-none">
                <span className="text-3xl font-bold text-slate-800 dark:text-white">{members.length}</span>
                <span className="text-xs text-slate-500">Total</span>
             </div>
          </div>
          <div className="flex justify-center gap-6 mt-4">
             {genderData.map((d, i) => (
               <div key={i} className="flex items-center gap-2">
                 <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }}></div>
                 <span className="text-sm font-medium text-slate-600 dark:text-slate-300">{d.name} ({d.value})</span>
               </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon: Icon, label, value, color }: { icon: any, label: string, value: string | number, color: string }) => (
  <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
        <h3 className="text-2xl font-bold mt-1 text-slate-800 dark:text-white">{value}</h3>
      </div>
      <div className={`p-3 rounded-xl ${color} bg-opacity-10 text-${color.split('-')[1]}-600 dark:text-${color.split('-')[1]}-400`}>
        <Icon size={24} />
      </div>
    </div>
  </div>
);
