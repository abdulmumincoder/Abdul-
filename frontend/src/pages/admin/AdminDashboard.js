import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { TrendingUp, DollarSign, ShoppingCart, Calendar } from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';
import { toast } from 'sonner';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { getAuthHeader } = useAuth();

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API}/dashboard/stats`, {
        headers: getAuthHeader()
      });
      setStats(response.data);
    } catch (error) {
      toast.error('Failed to load dashboard stats');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#0F172A]">Dashboard</h1>
        <p className="text-[#64748B] mt-2">Overview of your data bundle sales</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-[#10B981]/10 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-[#10B981]" />
            </div>
          </div>
          <p className="text-sm text-[#64748B] mb-1">Total Sales</p>
          <p className="text-2xl font-bold text-[#0F172A]">GH₵ {stats?.total_sales?.toFixed(2) || '0.00'}</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-[#F59E0B]/10 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-[#F59E0B]" />
            </div>
          </div>
          <p className="text-sm text-[#64748B] mb-1">Today's Sales</p>
          <p className="text-2xl font-bold text-[#0F172A]">GH₵ {stats?.today_sales?.toFixed(2) || '0.00'}</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center">
              <ShoppingCart className="w-6 h-6 text-[#3B82F6]" />
            </div>
          </div>
          <p className="text-sm text-[#64748B] mb-1">Total Transactions</p>
          <p className="text-2xl font-bold text-[#0F172A]">{stats?.total_transactions || 0}</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-[#8B5CF6]/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-[#8B5CF6]" />
            </div>
          </div>
          <p className="text-sm text-[#64748B] mb-1">Today's Transactions</p>
          <p className="text-2xl font-bold text-[#0F172A]">{stats?.today_transactions || 0}</p>
        </div>
      </div>

      {/* Network Sales */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
        <h2 className="text-xl font-bold text-[#0F172A] mb-6">Sales by Network</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-[#FFCC00]/10 rounded-lg">
            <span className="font-semibold text-[#0F172A]">MTN Ghana</span>
            <span className="text-xl font-bold text-[#0F172A]">
              GH₵ {stats?.network_sales?.mtn?.toFixed(2) || '0.00'}
            </span>
          </div>
          <div className="flex items-center justify-between p-4 bg-[#E60000]/10 rounded-lg">
            <span className="font-semibold text-[#0F172A]">Telecel Ghana</span>
            <span className="text-xl font-bold text-[#0F172A]">
              GH₵ {stats?.network_sales?.telecel?.toFixed(2) || '0.00'}
            </span>
          </div>
          <div className="flex items-center justify-between p-4 bg-[#003399]/10 rounded-lg">
            <span className="font-semibold text-[#0F172A]">AirtelTigo</span>
            <span className="text-xl font-bold text-[#0F172A]">
              GH₵ {stats?.network_sales?.airteltigo?.toFixed(2) || '0.00'}
            </span>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
