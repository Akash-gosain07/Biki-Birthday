
import React from 'react';

const GiftCard: React.FC = () => {
  const upiId = "9337626317@axl";
  const name = "Biksit";
  const upiUrl = `upi://pay?pa=${upiId}&pn=${name}`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(upiUrl)}`;

  return (
    <div className="max-w-md w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl transform transition hover:scale-105 duration-300">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-white mb-2">Birthday Treat for Biksit 🎂</h3>
        <p className="text-slate-300 text-sm">Scan to send a gift or tap the button below!</p>
      </div>

      <div className="flex justify-center mb-8">
        <div className="bg-white p-4 rounded-2xl shadow-inner group">
          <img 
            src={qrCodeUrl} 
            alt="UPI QR Code" 
            className="w-40 h-40 transition group-hover:scale-110 duration-500"
          />
        </div>
      </div>

      <div className="space-y-4">
        <a 
          href={upiUrl}
          className="block w-full py-4 px-6 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white font-bold rounded-2xl text-center shadow-lg transition-all active:scale-95"
        >
          Send Gift via UPI
        </a>
        <div className="text-center">
          <span className="text-xs text-slate-400 font-mono tracking-wider">{upiId}</span>
        </div>
      </div>
    </div>
  );
};

export default GiftCard;
