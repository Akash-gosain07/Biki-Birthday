
import React from 'react';

const Balloon: React.FC<{ color: string; delay: string; left: string }> = ({ color, delay, left }) => (
  <div 
    className="absolute bottom-[-100px] animate-float opacity-70"
    style={{ 
      left, 
      animation: `float-up 10s linear infinite ${delay}`,
      zIndex: 10
    }}
  >
    <div className={`w-16 h-20 rounded-t-full rounded-b-[40%] ${color} relative shadow-xl`}>
      <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-b-[12px]" style={{ borderBottomColor: color.replace('bg-', '') }} />
      <div className="absolute bottom-[-40px] left-1/2 w-[2px] h-10 bg-white/30" />
    </div>
  </div>
);

const FloatingBalloons: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      <style>{`
        @keyframes float-up {
          0% { transform: translateY(0) rotate(0); opacity: 0; }
          10% { opacity: 0.7; }
          90% { opacity: 0.7; }
          100% { transform: translateY(-120vh) rotate(20deg); opacity: 0; }
        }
      `}</style>
      <Balloon color="bg-pink-500" delay="0s" left="10%" />
      <Balloon color="bg-blue-500" delay="2s" left="25%" />
      <Balloon color="bg-yellow-400" delay="5s" left="40%" />
      <Balloon color="bg-purple-500" delay="1s" left="60%" />
      <Balloon color="bg-red-500" delay="4s" left="75%" />
      <Balloon color="bg-green-500" delay="3s" left="90%" />
    </div>
  );
};

export default FloatingBalloons;
