import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LogIn, Gift, Star, ShieldCheck } from 'lucide-react';

interface AuthOverlayProps {
  onLogin: (user: { name: string; email: string; photo?: string }) => void;
}

const AuthOverlay: React.FC<AuthOverlayProps> = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = () => {
    setLoading(true);
    // Simulate Google OAuth Redirect/Popup
    setTimeout(() => {
      onLogin({
        name: 'Lucky Player',
        email: 'lucky@example.com',
        photo: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lucky'
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black overflow-hidden font-sans">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-600 rounded-full blur-[120px] animate-pulse delay-700" />
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 w-full max-w-md p-8 text-center"
      >
        <div className="mb-8 flex flex-col items-center">
          <div className="w-20 h-20 bg-gradient-to-tr from-orange-500 to-red-600 rounded-3xl flex items-center justify-center shadow-2xl mb-6 transform rotate-12">
            <Star className="w-10 h-10 text-white fill-white" />
          </div>
          <h1 className="text-5xl font-black italic tracking-tighter text-white mb-2">
            FRUIT <span className="text-orange-500">CRUSH</span>
          </h1>
          <p className="text-neutral-400 text-lg">Win big. Cash out instantly.</p>
        </div>

        <div className="bg-neutral-900/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl space-y-8">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white">Welcome Back!</h2>
            <div className="flex justify-center gap-4">
               <div className="bg-white/5 border border-white/10 px-4 py-3 rounded-2xl flex flex-col items-center gap-1 flex-1">
                  <span className="text-green-500 font-bold text-xl">R 100</span>
                  <span className="text-[10px] text-neutral-500 uppercase font-black tracking-widest leading-none">Cash Bonus</span>
               </div>
               <div className="bg-white/5 border border-white/10 px-4 py-3 rounded-2xl flex flex-col items-center gap-1 flex-1">
                  <span className="text-purple-500 font-bold text-xl">150</span>
                  <span className="text-[10px] text-neutral-500 uppercase font-black tracking-widest leading-none">Free Spins</span>
               </div>
            </div>
            <p className="text-xs text-neutral-500">Sign in to claim your registration rewards and start earning real cash withdrawals.</p>
          </div>

          <button
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full bg-white text-black hover:bg-neutral-200 disabled:opacity-50 py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all transform active:scale-95 shadow-xl shadow-white/5"
          >
            {loading ? (
              <div className="w-6 h-6 border-2 border-black/30 border-t-black rounded-full animate-spin" />
            ) : (
              <>
                <svg viewBox="0 0 24 24" width="20" height="20">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Continue with Google
              </>
            )}
          </button>

          <div className="flex items-center justify-center gap-2 text-neutral-500">
            <ShieldCheck className="w-4 h-4 text-green-600" />
            <span className="text-xs">Secure login powered by Google Auth</span>
          </div>
        </div>

        <div className="mt-8 flex justify-center gap-6 text-neutral-600">
           <div className="flex items-center gap-1">
             <Gift className="w-4 h-4" />
             <span className="text-[10px] uppercase font-bold tracking-widest">Bonus R100</span>
           </div>
           <div className="flex items-center gap-1">
             <LogIn className="w-4 h-4" />
             <span className="text-[10px] uppercase font-bold tracking-widest">Instant Pay</span>
           </div>
        </div>
      </motion.div>
    </div>
  );
};

export default AuthOverlay;