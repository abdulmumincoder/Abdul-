import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, Zap, Shield, Clock } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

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
          <p className="text-base md:text-lg text-[#64748B] max-w-2xl mx-auto">
            Fast, secure, and reliable data bundles for all networks. Get connected in seconds.
          </p>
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

        {/* Network Selection */}
        <div className="mb-8">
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

        {/* Footer */}
        <div className="text-center mt-16 pt-8 border-t border-[#E2E8F0]">
          <p className="text-sm text-[#64748B]">
            Need help? Contact support at <a href="tel:+233200000000" className="text-[#0F172A] font-semibold hover:underline">+233 20 000 0000</a>
          </p>
        </div>
      </div>
    </div>
  );
}
