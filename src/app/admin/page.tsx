'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { 
  Users, 
  FileText, 
  DollarSign, 
  TrendingUp, 
  Activity,
  Calendar,
  BarChart3,
  Settings
} from 'lucide-react';

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === 'loading') return;
    
    if (!session || (session.user as any)?.role !== 'admin') {
      router.push('/login');
    } else {
      setLoading(false);
    }
  }, [session, status, router]);

  if (loading || status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  const stats = [
    { label: 'Total Users', value: '1,234', icon: Users, color: 'bg-blue-500' },
    { label: 'Total Donations', value: '$45,678', icon: DollarSign, color: 'bg-green-500' },
    { label: 'Published Articles', value: '89', icon: FileText, color: 'bg-purple-500' },
    { label: 'Monthly Growth', value: '+12.5%', icon: TrendingUp, color: 'bg-orange-500' },
  ];

  const recentActivities = [
    { action: 'New user registered', user: 'john@example.com', time: '2 minutes ago' },
    { action: 'Donation received', user: 'sarah@example.com', time: '15 minutes ago' },
    { action: 'Article published', user: 'Admin', time: '1 hour ago' },
    { action: 'Newsletter sent', user: 'System', time: '2 hours ago' },
    { action: 'New user registered', user: 'mike@example.com', time: '3 hours ago' },
  ];

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-12">
        <div className="container-custom">
          <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-primary-100">Welcome back, {session?.user?.name}</p>
        </div>
      </div>

      <div className="container-custom py-12">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md">
                <div className="flex items-center justify-between mb-4">
                  <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                    <Icon className="text-white" size={24} />
                  </div>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-md">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center">
                <Activity className="mr-2 text-primary-600" size={28} />
                Recent Activity
              </h2>
              <button className="text-primary-600 hover:text-primary-700 font-semibold text-sm">
                View All
              </button>
            </div>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start space-x-4 pb-4 border-b border-gray-100 last:border-0">
                  <div className="bg-primary-100 rounded-full p-2 flex-shrink-0">
                    <Activity size={16} className="text-primary-600" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-900">{activity.action}</p>
                    <p className="text-sm text-gray-600">{activity.user}</p>
                  </div>
                  <div className="text-xs text-gray-500">{activity.time}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Quick Actions</h2>
            <div className="space-y-3">
              <button className="w-full flex items-center space-x-3 p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                <Users className="text-blue-600" size={20} />
                <span className="font-semibold text-gray-900">Manage Users</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors">
                <FileText className="text-green-600" size={20} />
                <span className="font-semibold text-gray-900">Create Article</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors">
                <BarChart3 className="text-purple-600" size={20} />
                <span className="font-semibold text-gray-900">View Reports</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-4 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors">
                <Calendar className="text-orange-600" size={20} />
                <span className="font-semibold text-gray-900">Manage Events</span>
              </button>
              <button className="w-full flex items-center space-x-3 p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                <Settings className="text-gray-600" size={20} />
                <span className="font-semibold text-gray-900">Settings</span>
              </button>
            </div>
          </div>
        </div>

        {/* Donations Overview */}
        <div className="mt-8 bg-white rounded-xl p-6 shadow-md">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <DollarSign className="mr-2 text-green-600" size={28} />
            Donations Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-green-50 rounded-lg">
              <div className="text-3xl font-bold text-green-600 mb-2">$12,345</div>
              <div className="text-gray-600">This Month</div>
            </div>
            <div className="text-center p-6 bg-blue-50 rounded-lg">
              <div className="text-3xl font-bold text-blue-600 mb-2">$89,012</div>
              <div className="text-gray-600">This Quarter</div>
            </div>
            <div className="text-center p-6 bg-purple-50 rounded-lg">
              <div className="text-3xl font-bold text-purple-600 mb-2">$234,567</div>
              <div className="text-gray-600">This Year</div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
