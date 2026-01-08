import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, Zap, Shield, Clock, Facebook, Twitter, Instagram, Mail } from 'lucide-react';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Home() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      const response = await axios.get(`${API}/settings`);
      setSettings(response.data);
    } catch (error) {
      console.error('Failed to load settings:', error);
    }
  };

  const networks = [
    {
      id: 'mtn',
      name: 'MTN Ghana',
      color: '#FFCC00',
      textColor: '#000000',
      accentColor: '#E6B800',
      logo: 'https://placehold.co/100x100/FFCC00/000000?text=MTN'
    },
    {
      id: 'telecel',
      name: 'Telecel Ghana',
      color: '#E60000',
      textColor: '#FFFFFF',
      accentColor: '#CC0000',
      logo: 'https://placehold.co/100x100/E60000/FFFFFF?text=Telecel'
    },
    {
      id: 'airteltigo',
      name: 'AirtelTigo',
      color: '#003399',
      textColor: '#FFFFFF',
      accentColor: '#002266',
      logo: 'https://placehold.co/100x100/003399/FFFFFF?text=AT'
    }
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Hero Section */}
      <div className="max-w-md mx-auto md:max-w-4xl lg:max-w-6xl px-4 md:px-8 py-12 md:py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#0F172A] mb-4">
            Buy Mobile Data<br />Instantly in Ghana
          </h1>
          <p className="text-base md:text-lg text-[#64748B] max-w-2xl mx-auto mb-8">
            Fast, secure, and reliable data bundles for all networks. Get connected in seconds.
          </p>
        </div>

        {/* Network Selection - Directly Below Heading */}
        <div className="mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-[#0F172A] text-center mb-8">
            Select Your Network
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {networks.map((network) => (
              <div
                key={network.id}
                data-testid={`network-card-${network.id}`}
                onClick={() => navigate(`/bundles/${network.id}`)}
                className="relative overflow-hidden rounded-2xl p-8 h-48 flex flex-col justify-between cursor-pointer border-2 border-transparent hover:border-black/5 network-card-hover noise-texture"
                style={{ backgroundColor: network.color }}
              >
                <div>
                  <img
                    src={network.logo}
                    alt={network.name}
                    className="w-16 h-16 mb-4 opacity-90"
                  />
                </div>
                <div>
                  <h3
                    className="text-2xl font-bold mb-1"
                    style={{ color: network.textColor }}
                  >
                    {network.name}
                  </h3>
                  <p
                    className="text-sm font-medium opacity-90"
                    style={{ color: network.textColor }}
                  >
                    View data bundles
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          <div className="bg-white rounded-xl p-4 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <Zap className="w-8 h-8 mx-auto mb-2 text-[#10B981]" />
            <p className="text-sm font-semibold text-[#0F172A]">Instant<br />Delivery</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <Shield className="w-8 h-8 mx-auto mb-2 text-[#10B981]" />
            <p className="text-sm font-semibold text-[#0F172A]">Secure<br />Payment</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <Clock className="w-8 h-8 mx-auto mb-2 text-[#10B981]" />
            <p className="text-sm font-semibold text-[#0F172A]">24/7<br />Support</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <Phone className="w-8 h-8 mx-auto mb-2 text-[#10B981]" />
            <p className="text-sm font-semibold text-[#0F172A]">All<br />Networks</p>
          </div>
        </div>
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
