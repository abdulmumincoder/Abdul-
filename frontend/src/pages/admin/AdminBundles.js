import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { Plus, Edit, Trash2, Power } from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function AdminBundles() {
  const [bundles, setBundles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingBundle, setEditingBundle] = useState(null);
  const [formData, setFormData] = useState({
    network: 'mtn',
    data_size: '',
    price: '',
    validity: '',
    enabled: true
  });
  const { getAuthHeader } = useAuth();

  useEffect(() => {
    fetchBundles();
  }, []);

  const fetchBundles = async () => {
    try {
      const response = await axios.get(`${API}/bundles`, {
        headers: getAuthHeader()
      });
      setBundles(response.data);
    } catch (error) {
      toast.error('Failed to load bundles');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingBundle) {
        await axios.patch(
          `${API}/bundles/${editingBundle.id}`,
          formData,
          { headers: getAuthHeader() }
        );
        toast.success('Bundle updated successfully');
      } else {
        await axios.post(
          `${API}/bundles`,
          formData,
          { headers: getAuthHeader() }
        );
        toast.success('Bundle created successfully');
      }
      setDialogOpen(false);
      resetForm();
      fetchBundles();
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Operation failed');
    }
  };

  const handleDelete = async (bundleId) => {
    if (!window.confirm('Are you sure you want to delete this bundle?')) return;
    
    try {
      await axios.delete(`${API}/bundles/${bundleId}`, {
        headers: getAuthHeader()
      });
      toast.success('Bundle deleted');
      fetchBundles();
    } catch (error) {
      toast.error('Failed to delete bundle');
    }
  };

  const toggleEnabled = async (bundle) => {
    try {
      await axios.patch(
        `${API}/bundles/${bundle.id}`,
        { enabled: !bundle.enabled },
        { headers: getAuthHeader() }
      );
      toast.success(bundle.enabled ? 'Bundle disabled' : 'Bundle enabled');
      fetchBundles();
    } catch (error) {
      toast.error('Operation failed');
    }
  };

  const openEditDialog = (bundle) => {
    setEditingBundle(bundle);
    setFormData({
      network: bundle.network,
      data_size: bundle.data_size,
      price: bundle.price,
      validity: bundle.validity,
      enabled: bundle.enabled
    });
    setDialogOpen(true);
  };

  const resetForm = () => {
    setEditingBundle(null);
    setFormData({
      network: 'mtn',
      data_size: '',
      price: '',
      validity: '',
      enabled: true
    });
  };

  const networkColors = {
    mtn: '#FFCC00',
    telecel: '#E60000',
    airteltigo: '#003399'
  };

  return (
    <AdminLayout>
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-[#0F172A]">Bundle Management</h1>
          <p className="text-[#64748B] mt-2">Create and manage data bundles</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button
              onClick={() => { resetForm(); setDialogOpen(true); }}
              data-testid="add-bundle-button"
              className="bg-slate-900 text-white h-12 px-6 rounded-xl font-bold hover:bg-slate-800"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add Bundle
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingBundle ? 'Edit Bundle' : 'Create New Bundle'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Network</label>
                <select
                  value={formData.network}
                  onChange={(e) => setFormData({ ...formData, network: e.target.value })}
                  className="h-12 rounded-xl border-slate-200 bg-white px-4 w-full"
                  required
                >
                  <option value="mtn">MTN Ghana</option>
                  <option value="telecel">Telecel Ghana</option>
                  <option value="airteltigo">AirtelTigo</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Data Size</label>
                <input
                  type="text"
                  placeholder="e.g. 1GB, 500MB"
                  value={formData.data_size}
                  onChange={(e) => setFormData({ ...formData, data_size: e.target.value })}
                  className="h-12 rounded-xl border-slate-200 bg-white px-4 w-full"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Price (GHS)</label>
                <input
                  type="number"
                  step="0.01"
                  placeholder="e.g. 5.00"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                  className="h-12 rounded-xl border-slate-200 bg-white px-4 w-full"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Validity</label>
                <input
                  type="text"
                  placeholder="e.g. 7 days, 30 days"
                  value={formData.validity}
                  onChange={(e) => setFormData({ ...formData, validity: e.target.value })}
                  className="h-12 rounded-xl border-slate-200 bg-white px-4 w-full"
                  required
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={formData.enabled}
                  onChange={(e) => setFormData({ ...formData, enabled: e.target.checked })}
                  className="w-4 h-4"
                />
                <label className="text-sm font-semibold">Enabled</label>
              </div>
              <Button type="submit" className="w-full bg-slate-900 text-white h-12 rounded-xl font-bold hover:bg-slate-800">
                {editingBundle ? 'Update Bundle' : 'Create Bundle'}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {bundles.map((bundle) => (
            <div
              key={bundle.id}
              className="bg-white rounded-xl p-6 shadow-sm border border-slate-100"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className="px-3 py-1 rounded-lg text-xs font-bold uppercase"
                  style={{
                    backgroundColor: networkColors[bundle.network],
                    color: bundle.network === 'mtn' ? '#000' : '#FFF'
                  }}
                >
                  {bundle.network}
                </div>
                <button
                  onClick={() => toggleEnabled(bundle)}
                  data-testid={`toggle-bundle-${bundle.id}`}
                  className={`p-2 rounded-lg ${
                    bundle.enabled ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                  }`}
                >
                  <Power className="w-4 h-4" />
                </button>
              </div>
              <h3 className="text-2xl font-bold text-[#0F172A] mb-1">{bundle.data_size}</h3>
              <p className="text-[#64748B] text-sm mb-2">Valid for {bundle.validity}</p>
              <p className="text-xl font-bold text-[#0F172A] mb-4">GH₵ {bundle.price.toFixed(2)}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => openEditDialog(bundle)}
                  data-testid={`edit-bundle-${bundle.id}`}
                  className="flex-1 h-10 bg-slate-100 text-slate-900 rounded-lg font-semibold hover:bg-slate-200 flex items-center justify-center gap-2"
                >
                  <Edit className="w-4 h-4" /> Edit
                </button>
                <button
                  onClick={() => handleDelete(bundle.id)}
                  data-testid={`delete-bundle-${bundle.id}`}
                  className="flex-1 h-10 bg-red-50 text-red-600 rounded-lg font-semibold hover:bg-red-100 flex items-center justify-center gap-2"
                >
                  <Trash2 className="w-4 h-4" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminLayout>
  );
}
