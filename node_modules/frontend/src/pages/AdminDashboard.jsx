import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { BarChart3, Users, ShoppingCart, TrendingUp } from 'lucide-react';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }

    const fetchStats = async () => {
      try {
        // Placeholder for stats - will be fetched from API
        setStats({
          totalUsers: 150,
          totalProducts: 250,
          totalOrders: 450,
          totalRevenue: 45000,
        });
      } catch (error) {
        console.error('Failed to fetch stats', error);
      }
    };

    fetchStats();
  }, [user, navigate]);

  const StatCard = ({ icon: Icon, label, value, color }) => (
    <div className="card p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-600 text-sm font-semibold">{label}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
        <div className={`p-3 rounded-full ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container-custom">
        <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-gray-600 mb-8">Welcome, {user?.name}!</p>

        {/* Stats Grid */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              icon={Users}
              label="Total Users"
              value={stats.totalUsers}
              color="bg-blue-500"
            />
            <StatCard
              icon={ShoppingCart}
              label="Total Products"
              value={stats.totalProducts}
              color="bg-green-500"
            />
            <StatCard
              icon={TrendingUp}
              label="Total Orders"
              value={stats.totalOrders}
              color="bg-purple-500"
            />
            <StatCard
              icon={BarChart3}
              label="Total Revenue"
              value={`$${(stats.totalRevenue / 1000).toFixed(0)}k`}
              color="bg-orange-500"
            />
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { title: 'Manage Products', action: () => navigate('/admin/products') },
            { title: 'View Orders', action: () => navigate('/admin/orders') },
            { title: 'Manage Users', action: () => navigate('/admin/users') },
            { title: 'View Analytics', action: () => navigate('/admin/analytics') },
          ].map((item, index) => (
            <button
              key={index}
              onClick={item.action}
              className="card p-6 text-left hover:shadow-lg transition"
            >
              <h3 className="font-bold text-lg text-orange-500">{item.title}</h3>
              <p className="text-gray-600 text-sm mt-2">Click to manage</p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
