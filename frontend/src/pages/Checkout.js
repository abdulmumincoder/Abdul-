import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Phone, CreditCard } from 'lucide-react';
import axios from 'axios';
import { toast } from 'sonner';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { bundle, network, config } = location.state || {};
  
  const [phoneNumber, setPhoneNumber] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [processing, setProcessing] = useState(false);

  if (!bundle || !config) {
    navigate('/');
    return null;
  }

  const paymentMethods = [
    { id: 'mtn_momo', name: 'MTN Mobile Money', icon: '📱' },
    { id: 'telecel_cash', name: 'Telecel Cash', icon: '💳' },
    { id: 'airteltigo_money', name: 'AirtelTigo Money', icon: '💰' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!phoneNumber || !paymentMethod) {
      toast.error('Please fill all fields');
      return;
    }

    if (phoneNumber.length < 10) {
      toast.error('Please enter a valid phone number');
      return;
    }

    setProcessing(true);

    try {
      const response = await axios.post(`${API}/transactions`, {
        bundle_id: bundle.id,
        phone_number: phoneNumber,
        payment_method: paymentMethod
      });

      toast.success('Payment successful!');
      navigate('/success', { state: { transaction: response.data, config } });
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Payment failed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <div
        className="shadow-sm"
        style={{ backgroundColor: config.color }}
      >
        <div className="max-w-md mx-auto px-4 py-6">
          <button
            onClick={() => navigate(-1)}
            data-testid="checkout-back-button"
            className="flex items-center gap-2 mb-4 font-semibold btn-scale"
            style={{ color: config.textColor }}
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>
          <h1
            className="text-3xl font-bold"
            style={{ color: config.textColor }}
          >
            Checkout
          </h1>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-8">
        {/* Bundle Summary */}
        <div className="bg-white rounded-2xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] mb-6">
          <h2 className="text-lg font-bold text-[#0F172A] mb-4">Order Summary</h2>
          <div className="flex justify-between items-center mb-2">
            <span className="text-[#64748B]">Network</span>
            <span className="font-semibold text-[#0F172A]">{config.name}</span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-[#64748B]">Data Bundle</span>
            <span className="font-semibold text-[#0F172A]">{bundle.data_size}</span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-[#64748B]">Validity</span>
            <span className="font-semibold text-[#0F172A]">{bundle.validity}</span>
          </div>
          <div className="border-t border-[#E2E8F0] my-4"></div>
          <div className="flex justify-between items-center">
            <span className="text-lg font-bold text-[#0F172A]">Total</span>
            <span className="text-2xl font-bold" style={{ color: config.color }}>
              GH₵ {bundle.price.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Checkout Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Phone Number */}
          <div>
            <label className="block text-sm font-semibold text-[#0F172A] mb-2">
              <Phone className="w-4 h-4 inline mr-2" />
              Phone Number
            </label>
            <input
              type="tel"
              data-testid="phone-input"
              placeholder="e.g. 0241234567"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              className="h-14 rounded-xl border-slate-200 bg-white text-lg px-4 focus:ring-2 focus:ring-slate-900 focus:border-transparent w-full"
              required
            />
          </div>

          {/* Payment Method */}
          <div>
            <label className="block text-sm font-semibold text-[#0F172A] mb-2">
              <CreditCard className="w-4 h-4 inline mr-2" />
              Payment Method
            </label>
            <div className="space-y-3">
              {paymentMethods.map((method) => (
                <div
                  key={method.id}
                  data-testid={`payment-method-${method.id}`}
                  onClick={() => setPaymentMethod(method.id)}
                  className={`bg-white border-2 rounded-xl p-4 cursor-pointer btn-scale ${
                    paymentMethod === method.id
                      ? 'border-slate-900'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{method.icon}</span>
                    <span className="font-semibold text-[#0F172A]">{method.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            data-testid="confirm-payment-button"
            disabled={processing}
            className="w-full h-12 rounded-xl font-bold text-lg btn-scale disabled:opacity-50 disabled:cursor-not-allowed"
            style={{
              backgroundColor: config.color,
              color: config.textColor
            }}
          >
            {processing ? 'Processing...' : `Pay GH₵ ${bundle.price.toFixed(2)}`}
          </button>
        </form>

        <p className="text-center text-sm text-[#64748B] mt-6">
          Your data will be delivered instantly after payment confirmation.
        </p>
      </div>
    </div>
  );
}
