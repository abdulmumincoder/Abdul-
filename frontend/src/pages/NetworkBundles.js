import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Wifi } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const networkConfig = {
  mtn: {
    name: 'MTN Ghana',
    color: '#FFCC00',
    textColor: '#000000',
    accentColor: '#E6B800'
  },
  telecel: {
    name: 'Telecel Ghana',
    color: '#E60000',
    textColor: '#FFFFFF',
    accentColor: '#CC0000'
  },
  airteltigo: {
    name: 'AirtelTigo',
    color: '#003399',
    textColor: '#FFFFFF',
    accentColor: '#002266'
  }
};

export default function NetworkBundles() {
  const { network } = useParams();
  const navigate = useNavigate();
  const [bundles, setBundles] = useState([]);
  const [loading, setLoading] = useState(true);
  const config = networkConfig[network];

  useEffect(() => {
    fetchBundles();
  }, [network]);

  const fetchBundles = async () => {
    try {
      const response = await axios.get(`${API}/bundles?network=${network}&enabled_only=true`);
      setBundles(response.data);
    } catch (error) {
      toast.error('Failed to load bundles');
    } finally {
      setLoading(false);
    }
  };

  if (!config) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-500">Invalid network</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <div
        className="shadow-sm"
        style={{ backgroundColor: config.color }}
      >
        <div className="max-w-md mx-auto md:max-w-4xl px-4 py-6">
          <button
            onClick={() => navigate('/')}
            data-testid="back-button"
            className="flex items-center gap-2 mb-4 font-semibold btn-scale"
            style={{ color: config.textColor }}
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>
          <h1
            className="text-3xl md:text-4xl font-bold"
            style={{ color: config.textColor }}
          >
            {config.name}
          </h1>
          <p
            className="text-sm md:text-base mt-2 opacity-90"
            style={{ color: config.textColor }}
          >
            Select a data bundle below
          </p>
        </div>
      </div>

      {/* Bundles List */}
      <div className="max-w-md mx-auto md:max-w-4xl px-4 py-8">
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900 mx-auto"></div>
            <p className="mt-4 text-slate-600">Loading bundles...</p>
          </div>
        ) : bundles.length === 0 ? (
          <div className="text-center py-12">
            <Wifi className="w-16 h-16 mx-auto mb-4 text-slate-400" />
            <p className="text-slate-600">No bundles available for this network yet.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {bundles.map((bundle) => (
              <div
                key={bundle.id}
                data-testid={`bundle-item-${bundle.id}`}
                onClick={() => navigate('/checkout', { state: { bundle, network, config } })}
                className="bg-white border border-slate-100 rounded-xl p-4 flex items-center justify-between cursor-pointer hover:border-slate-300 shadow-sm bundle-item-hover"
              >
                <div>
                  <h3 className="text-xl font-bold text-[#0F172A]">{bundle.data_size}</h3>
                  <p className="text-sm text-[#64748B]">Valid for {bundle.validity}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold" style={{ color: config.color }}>
                    GH₵ {bundle.price.toFixed(2)}
                  </p>
                  <button
                    data-testid={`buy-btn-${bundle.id}`}
                    className="mt-2 h-10 px-5 rounded-xl font-bold btn-scale"
                    style={{
                      backgroundColor: config.color,
                      color: config.textColor
                    }}
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
