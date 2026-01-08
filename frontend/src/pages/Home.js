import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, Zap, Shield, Clock, Wifi, Facebook, Twitter, Instagram, Mail } from 'lucide-react';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const networkConfig = {
  mtn: {
    name: 'MTN Ghana',
    color: '#FFCC00',
    textColor: '#000000',
    accentColor: '#E6B800',
    icon: '📱'
  },
  telecel: {
    name: 'Telecel Ghana',
    color: '#E60000',
    textColor: '#FFFFFF',
    accentColor: '#CC0000',
    icon: '📡'
  },
  airteltigo: {
    name: 'AirtelTigo',
    color: '#003399',
    textColor: '#FFFFFF',
    accentColor: '#002266',
    icon: '🌐'
  }
};

export default function Home() {
  const navigate = useNavigate();
  const [bundles, setBundles] = useState({ mtn: [], telecel: [], airteltigo: [] });
  const [loading, setLoading] = useState(true);
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [mtnRes, telecelRes, airteltigoRes, settingsRes] = await Promise.all([
        axios.get(`${API}/bundles?network=mtn&enabled_only=true`),
        axios.get(`${API}/bundles?network=telecel&enabled_only=true`),
        axios.get(`${API}/bundles?network=airteltigo&enabled_only=true`),
        axios.get(`${API}/settings`)
      ]);
      
      setBundles({
        mtn: mtnRes.data.slice(0, 6),
        telecel: telecelRes.data.slice(0, 6),
        airteltigo: airteltigoRes.data.slice(0, 6)
      });
      setSettings(settingsRes.data);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBundleClick = (bundle, network) => {
    navigate('/checkout', { 
      state: { 
        bundle, 
        network, 
        config: networkConfig[network] 
      } 
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F8FAFC] via-[#F1F5F9] to-[#E2E8F0]">
      {/* Hero Section with Animated Background */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20"></div>
        
        <div className="max-w-7xl mx-auto px-4 py-20 md:py-28 relative z-10">
          <div className="text-center mb-12">
            <div className="inline-block mb-6">
              <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-6 py-3">
                <Wifi className="w-5 h-5 text-[#10B981]" />
                <span className="text-white font-semibold">Trusted by 50,000+ Customers</span>
              </div>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Buy Mobile Data<br />
              <span className="bg-gradient-to-r from-[#FFCC00] via-[#E60000] to-[#003399] bg-clip-text text-transparent">
                Instantly in Ghana
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-8">
              Fast • Secure • Trusted by 50,000+ Customers
            </p>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all">
                <Zap className="w-10 h-10 mx-auto mb-3 text-[#10B981]" />
                <p className="text-white font-semibold">Instant Delivery</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all">
                <Shield className="w-10 h-10 mx-auto mb-3 text-[#10B981]" />
                <p className="text-white font-semibold">Secure Payment</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all">
                <Clock className="w-10 h-10 mx-auto mb-3 text-[#10B981]" />
                <p className="text-white font-semibold">24/7 Support</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all">
                <Phone className="w-10 h-10 mx-auto mb-3 text-[#10B981]" />
                <p className="text-white font-semibold">All Networks</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Notice Banner */}
      {settings?.notice && (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
          <div className="max-w-7xl mx-auto px-4">
            <p className="text-yellow-800 font-medium">{settings.notice}</p>
          </div>
        </div>
      )}

      {/* Data Bundles Section */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        {loading ? (
          <div className="text-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-slate-900 mx-auto"></div>
            <p className="mt-6 text-slate-600 text-lg">Loading bundles...</p>
          </div>
        ) : (
          <div className="space-y-16">
            {/* MTN Bundles */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl" style={{ backgroundColor: networkConfig.mtn.color }}>
                  {networkConfig.mtn.icon}
                </div>
                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-[#0F172A]">{networkConfig.mtn.name}</h2>
                  <p className="text-slate-600">Choose your perfect data bundle</p>
                </div>
                <button
                  onClick={() => navigate('/bundles/mtn')}
                  className="hidden md:block px-6 py-3 rounded-xl font-bold transition-all hover:scale-105"
                  style={{ backgroundColor: networkConfig.mtn.color, color: networkConfig.mtn.textColor }}
                >
                  View All
                </button>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {bundles.mtn.map((bundle) => (
                  <div
                    key={bundle.id}
                    data-testid={`bundle-card-${bundle.id}`}
                    onClick={() => handleBundleClick(bundle, 'mtn')}
                    className="bg-white rounded-2xl p-6 shadow-lg border-2 border-transparent hover:border-[#FFCC00] hover:shadow-xl transition-all cursor-pointer group"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-[#0F172A] group-hover:text-[#FFCC00] transition-colors">{bundle.data_size}</h3>
                        <p className="text-sm text-slate-500">Valid for {bundle.validity}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-3xl font-bold text-[#FFCC00]">₵{bundle.price.toFixed(2)}</p>
                      </div>
                    </div>
                    <button
                      className="w-full py-3 rounded-xl font-bold transition-all group-hover:scale-105"
                      style={{ backgroundColor: networkConfig.mtn.color, color: networkConfig.mtn.textColor }}
                    >
                      Buy Now
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Telecel Bundles */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl" style={{ backgroundColor: networkConfig.telecel.color }}>
                  {networkConfig.telecel.icon}
                </div>
                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-[#0F172A]">{networkConfig.telecel.name}</h2>
                  <p className="text-slate-600">Choose your perfect data bundle</p>
                </div>
                <button
                  onClick={() => navigate('/bundles/telecel')}
                  className="hidden md:block px-6 py-3 rounded-xl font-bold transition-all hover:scale-105"
                  style={{ backgroundColor: networkConfig.telecel.color, color: networkConfig.telecel.textColor }}
                >
                  View All
                </button>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {bundles.telecel.map((bundle) => (
                  <div
                    key={bundle.id}
                    data-testid={`bundle-card-${bundle.id}`}
                    onClick={() => handleBundleClick(bundle, 'telecel')}
                    className="bg-white rounded-2xl p-6 shadow-lg border-2 border-transparent hover:border-[#E60000] hover:shadow-xl transition-all cursor-pointer group"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-[#0F172A] group-hover:text-[#E60000] transition-colors">{bundle.data_size}</h3>
                        <p className="text-sm text-slate-500">Valid for {bundle.validity}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-3xl font-bold text-[#E60000]">₵{bundle.price.toFixed(2)}</p>
                      </div>
                    </div>
                    <button
                      className="w-full py-3 rounded-xl font-bold transition-all group-hover:scale-105"
                      style={{ backgroundColor: networkConfig.telecel.color, color: networkConfig.telecel.textColor }}
                    >
                      Buy Now
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* AirtelTigo Bundles */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl" style={{ backgroundColor: networkConfig.airteltigo.color }}>
                  {networkConfig.airteltigo.icon}
                </div>
                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-[#0F172A]">{networkConfig.airteltigo.name}</h2>
                  <p className="text-slate-600">Choose your perfect data bundle</p>
                </div>
                <button
                  onClick={() => navigate('/bundles/airteltigo')}
                  className="hidden md:block px-6 py-3 rounded-xl font-bold transition-all hover:scale-105"
                  style={{ backgroundColor: networkConfig.airteltigo.color, color: networkConfig.airteltigo.textColor }}
                >
                  View All
                </button>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {bundles.airteltigo.map((bundle) => (
                  <div
                    key={bundle.id}
                    data-testid={`bundle-card-${bundle.id}`}
                    onClick={() => handleBundleClick(bundle, 'airteltigo')}
                    className="bg-white rounded-2xl p-6 shadow-lg border-2 border-transparent hover:border-[#003399] hover:shadow-xl transition-all cursor-pointer group"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-[#0F172A] group-hover:text-[#003399] transition-colors">{bundle.data_size}</h3>
                        <p className="text-sm text-slate-500">Valid for {bundle.validity}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-3xl font-bold text-[#003399]">₵{bundle.price.toFixed(2)}</p>
                      </div>
                    </div>
                    <button
                      className="w-full py-3 rounded-xl font-bold transition-all group-hover:scale-105"
                      style={{ backgroundColor: networkConfig.airteltigo.color, color: networkConfig.airteltigo.textColor }}
                    >
                      Buy Now
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Enhanced Footer */}
      <footer className="bg-slate-900 text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* About Section */}
            <div>
              <h3 className="text-xl font-bold mb-4">Ghana Data Store</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Your trusted partner for instant mobile data bundles across all major networks in Ghana. Fast, secure, and reliable.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-slate-400">
                <li><a href="/bundles/mtn" className="hover:text-[#FFCC00] transition-colors">MTN Bundles</a></li>
                <li><a href="/bundles/telecel" className="hover:text-[#E60000] transition-colors">Telecel Bundles</a></li>
                <li><a href="/bundles/airteltigo" className="hover:text-[#003399] transition-colors">AirtelTigo Bundles</a></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-lg font-bold mb-4">Support</h3>
              <ul className="space-y-2 text-slate-400">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  <a href={`tel:${settings?.support_phone || '+233200000000'}`} className="hover:text-white transition-colors">
                    {settings?.support_phone || '+233 20 000 0000'}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  <a href="mailto:support@ghanadatastore.com" className="hover:text-white transition-colors">
                    support@ghanadatastore.com
                  </a>
                </li>
                {settings?.whatsapp_link && (
                  <li>
                    <a href={settings.whatsapp_link} target="_blank" rel="noopener noreferrer" className="text-[#10B981] hover:text-[#059669] transition-colors">
                      WhatsApp Support →
                    </a>
                  </li>
                )}
              </ul>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="text-lg font-bold mb-4">Connect With Us</h3>
              <div className="flex gap-4">
                {settings?.facebook_url && (
                  <a
                    href={settings.facebook_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-[#1877F2] transition-colors"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                )}
                {settings?.twitter_url && (
                  <a
                    href={settings.twitter_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-[#1DA1F2] transition-colors"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                )}
                <a
                  href="#"
                  className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-gradient-to-r hover:from-[#F58529] hover:to-[#C13584] transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
              <p className="text-slate-400 text-sm mt-4">
                Follow us for updates, promotions, and data bundle deals!
              </p>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm">
              © 2025 Ghana Data Bundle Store. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-slate-400">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Refund Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
