import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle, Home } from 'lucide-react';

export default function Success() {
  const location = useLocation();
  const navigate = useNavigate();
  const { transaction, config } = location.state || {};

  if (!transaction) {
    navigate('/');
    return null;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] text-center">
          <div className="mb-6">
            <CheckCircle className="w-20 h-20 mx-auto text-[#10B981]" />
          </div>
          
          <h1 className="text-3xl font-bold text-[#0F172A] mb-4">
            Payment Successful!
          </h1>
          
          <p className="text-[#64748B] mb-8">
            Your {transaction.data_size} data bundle has been activated on <strong>{transaction.phone_number}</strong>
          </p>

          <div className="bg-[#F8FAFC] rounded-xl p-6 mb-8 text-left">
            <h2 className="text-sm font-semibold text-[#0F172A] mb-4">Transaction Details</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[#64748B]">Transaction ID</span>
                <span className="font-mono text-[#0F172A]">{transaction.id.substring(0, 8)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Data Bundle</span>
                <span className="text-[#0F172A] font-semibold">{transaction.data_size}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Amount Paid</span>
                <span className="text-[#0F172A] font-semibold">GH₵ {transaction.price.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#64748B]">Status</span>
                <span className="text-[#10B981] font-semibold capitalize">{transaction.status}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate('/')}
            data-testid="home-button"
            className="w-full h-12 bg-slate-900 text-white rounded-xl font-bold btn-scale flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5" />
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
