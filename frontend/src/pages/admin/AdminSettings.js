import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import { Save } from 'lucide-react';
import AdminLayout from '../../components/AdminLayout';
import { toast } from 'sonner';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function AdminSettings() {
  const [settings, setSettings] = useState({
    support_phone: '',
    whatsapp_link: '',
    facebook_url: '',
    twitter_url: '',
    notice: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { getAuthHeader } = useAuth();

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await axios.get(`${API}/settings`);
      setSettings(response.data);
    } catch (error) {
      toast.error('Failed to load settings');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      await axios.patch(
        `${API}/settings`,
        settings,
        { headers: getAuthHeader() }
      );
      toast.success('Settings updated successfully');
    } catch (error) {
      toast.error('Failed to update settings');
    } finally {
      setSaving(false);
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
        <h1 className="text-3xl font-bold text-[#0F172A]">Settings</h1>
        <p className="text-[#64748B] mt-2">Manage website settings and contact information</p>
      </div>

      <div className="bg-white rounded-xl p-8 shadow-sm border border-slate-100 max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-[#0F172A] mb-2">
              Support Phone Number
            </label>
            <input
              type="text"
              data-testid="support-phone-input"
              value={settings.support_phone}
              onChange={(e) => setSettings({ ...settings, support_phone: e.target.value })}
              className="h-12 rounded-xl border-slate-200 bg-white px-4 w-full"
              placeholder="+233 20 000 0000"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#0F172A] mb-2">
              WhatsApp Link
            </label>
            <input
              type="url"
              data-testid="whatsapp-link-input"
              value={settings.whatsapp_link}
              onChange={(e) => setSettings({ ...settings, whatsapp_link: e.target.value })}
              className="h-12 rounded-xl border-slate-200 bg-white px-4 w-full"
              placeholder="https://wa.me/233200000000"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#0F172A] mb-2">
              Facebook URL
            </label>
            <input
              type="url"
              data-testid="facebook-url-input"
              value={settings.facebook_url}
              onChange={(e) => setSettings({ ...settings, facebook_url: e.target.value })}
              className="h-12 rounded-xl border-slate-200 bg-white px-4 w-full"
              placeholder="https://facebook.com/yourpage"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#0F172A] mb-2">
              Twitter URL
            </label>
            <input
              type="url"
              data-testid="twitter-url-input"
              value={settings.twitter_url}
              onChange={(e) => setSettings({ ...settings, twitter_url: e.target.value })}
              className="h-12 rounded-xl border-slate-200 bg-white px-4 w-full"
              placeholder="https://twitter.com/yourhandle"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#0F172A] mb-2">
              Website Notice
            </label>
            <textarea
              data-testid="notice-input"
              value={settings.notice}
              onChange={(e) => setSettings({ ...settings, notice: e.target.value })}
              className="rounded-xl border-slate-200 bg-white px-4 py-3 w-full"
              rows="3"
              placeholder="e.g. MTN system temporarily down"
            ></textarea>
            <p className="text-sm text-[#64748B] mt-1">
              This message will be displayed on the home page
            </p>
          </div>

          <button
            type="submit"
            data-testid="save-settings-button"
            disabled={saving}
            className="w-full h-12 bg-slate-900 text-white rounded-xl font-bold btn-scale disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <Save className="w-5 h-5" />
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </form>
      </div>
    </AdminLayout>
  );
}
