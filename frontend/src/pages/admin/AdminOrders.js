import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { Filter } from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';
import { toast } from 'sonner';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function AdminOrders() {
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [networkFilter, setNetworkFilter] = useState('all');
  const { getAuthHeader } = useAuth();

  useEffect(() => {
    fetchTransactions();
  }, []);

  useEffect(() => {
    if (networkFilter === 'all') {
      setFilteredTransactions(transactions);
    } else {
      setFilteredTransactions(transactions.filter(t => t.network === networkFilter));
    }
  }, [networkFilter, transactions]);

  const fetchTransactions = async () => {
    try {
      const response = await axios.get(`${API}/transactions`, {
        headers: getAuthHeader()
      });
      setTransactions(response.data);
      setFilteredTransactions(response.data);
    } catch (error) {
      toast.error('Failed to load transactions');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (transactionId, newStatus) => {
    try {
      await axios.patch(
        `${API}/transactions/${transactionId}`,
        { status: newStatus },
        { headers: getAuthHeader() }
      );
      toast.success('Transaction status updated');
      fetchTransactions();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'failed':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const networkColors = {
    mtn: '#FFCC00',
    telecel: '#E60000',
    airteltigo: '#003399'
  };

  return (
    <AdminLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#0F172A]">Order Management</h1>
        <p className="text-[#64748B] mt-2">View and manage all transactions</p>
      </div>

      {/* Filter */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 mb-6">
        <div className="flex items-center gap-4">
          <Filter className="w-5 h-5 text-[#64748B]" />
          <select
            value={networkFilter}
            onChange={(e) => setNetworkFilter(e.target.value)}
            data-testid="network-filter"
            className="h-10 rounded-lg border-slate-200 bg-white px-4 font-semibold"
          >
            <option value="all">All Networks</option>
            <option value="mtn">MTN Ghana</option>
            <option value="telecel">Telecel Ghana</option>
            <option value="airteltigo">AirtelTigo</option>
          </select>
          <span className="text-sm text-[#64748B]">
            Showing {filteredTransactions.length} of {transactions.length} transactions
          </span>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900"></div>
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">ID</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">Network</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">Data</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">Phone</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">Amount</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">Status</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#0F172A]">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredTransactions.map((transaction) => (
                  <tr key={transaction.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4 text-sm font-mono text-[#64748B]">
                      {transaction.id.substring(0, 8)}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className="px-2 py-1 rounded text-xs font-bold uppercase"
                        style={{
                          backgroundColor: networkColors[transaction.network],
                          color: transaction.network === 'mtn' ? '#000' : '#FFF'
                        }}
                      >
                        {transaction.network}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-[#0F172A]">
                      {transaction.data_size}
                    </td>
                    <td className="px-6 py-4 text-sm text-[#64748B]">
                      {transaction.phone_number}
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-[#0F172A]">
                      GH₵ {transaction.price.toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                          getStatusColor(transaction.status)
                        }`}
                      >
                        {transaction.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={transaction.status}
                        onChange={(e) => updateStatus(transaction.id, e.target.value)}
                        data-testid={`status-select-${transaction.id}`}
                        className="h-8 text-xs rounded-lg border-slate-200 bg-white px-2 font-semibold"
                      >
                        <option value="pending">Pending</option>
                        <option value="completed">Completed</option>
                        <option value="failed">Failed</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
