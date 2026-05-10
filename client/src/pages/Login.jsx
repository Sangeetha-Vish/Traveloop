import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plane } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isFormValid = isEmailValid && password.length > 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!isFormValid) {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
      return;
    }

    const result = await login(email, password);
    if (result.success) {
      navigate('/landing');
    } else {
      setError(result.msg);
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
    }
  };

  const inputClasses = "w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3.5 focus:outline-none focus:border-white/40 focus:bg-white/10 transition-all placeholder-white/20 text-white text-sm font-light tracking-wide";

  return (
    <div className="flex min-h-screen bg-[#050505] text-white font-sans selection:bg-white/20">
      {/* Left Side - Premium Nature Image */}
      <div className="hidden lg:flex lg:w-[60%] relative overflow-hidden">
        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e?q=80&w=2000&auto=format&fit=crop"
          alt="Premium Nature"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-black/20" />
        
        <div className="relative z-10 flex flex-col justify-between p-20 w-full h-full">
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 border border-white/20 flex items-center justify-center backdrop-blur-md">
                <Plane className="w-5 h-5 text-white" />
             </div>
             <span className="text-xl font-bold tracking-[0.3em] uppercase">Traveloop</span>
          </div>
          
          <div className="max-w-xl">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="text-7xl font-serif font-black tracking-tighter leading-[0.9] mb-8"
            >
              The Art of <br />
              <span className="italic font-normal">Exploration.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="text-lg text-white/60 font-light tracking-wide leading-relaxed max-w-sm"
            >
              Curated journeys for the modern wanderer. <br />
              Your adventure begins where the map ends.
            </motion.p>
          </div>
          
          <div className="flex gap-8 text-[10px] font-bold tracking-[0.2em] uppercase text-white/40">
             <span>Est. 2024</span>
             <span>Traveloop Editorial</span>
          </div>
        </div>
      </div>

      {/* Right Side - Minimalist Form */}
      <div className="w-full lg:w-[40%] flex items-center justify-center p-8 sm:p-12 lg:p-24 bg-[#0a0a0a] border-l border-white/5">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full max-w-sm"
        >
          <div className="lg:hidden flex items-center gap-3 mb-16">
            <Plane className="w-6 h-6 text-white" />
            <span className="text-lg font-bold tracking-widest uppercase">Traveloop</span>
          </div>

          <div className="mb-12">
            <h2 className="text-3xl font-serif font-bold tracking-tight mb-2 italic">Welcome</h2>
            <p className="text-white/40 font-light text-sm tracking-wide">Enter your credentials to access your archive.</p>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 p-4 border border-red-500/20 bg-red-500/5 text-red-400 text-xs font-medium tracking-wide uppercase text-center"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-2">
              <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 ml-1">Archive ID (Email)</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClasses}
                placeholder="email@example.com"
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">Access Key (Password)</label>
                <Link to="#" className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 hover:text-white transition-colors">Forgot Key?</Link>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputClasses}
                placeholder="••••••••"
              />
            </div>
            
            <div className="pt-4">
              <button
                type="submit"
                disabled={!isFormValid}
                className="w-full bg-white text-black font-black uppercase text-[11px] tracking-[0.3em] py-5 rounded-none hover:bg-black hover:text-white hover:border hover:border-white transition-all duration-500 disabled:opacity-20 disabled:cursor-not-allowed group flex items-center justify-center gap-3"
              >
                Sign In
                <div className="w-1 h-1 bg-black group-hover:bg-white rounded-full transition-colors" />
              </button>
            </div>
          </form>

          <div className="mt-12 text-center">
            <p className="text-white/30 text-[10px] font-bold tracking-[0.2em] uppercase">
              New to the circle?{' '}
              <Link to="/register" className="text-white hover:underline underline-offset-4">
                Join Archive
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
