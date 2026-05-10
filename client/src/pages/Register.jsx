import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plane } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    city: '',
    password: '',
    additional_info: ''
  });
  const [error, setError] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email);
  const isPasswordValid = formData.password.length >= 8;
  const isFormValid = formData.first_name.trim() !== '' && formData.last_name.trim() !== '' && isEmailValid && isPasswordValid;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!isFormValid) {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
      return;
    }

    const result = await register(formData);
    if (result.success) {
      navigate('/landing');
    } else {
      setError(result.msg);
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
    }
  };

  const inputClasses = "w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 focus:outline-none focus:border-white/40 focus:bg-white/10 transition-all placeholder-white/20 text-white text-sm font-light tracking-wide";

  return (
    <div className="flex min-h-screen bg-[#050505] text-white font-sans selection:bg-white/20">
      {/* Left Side - Image */}
      <div className="hidden lg:flex lg:w-5/12 relative overflow-hidden">
        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2000&auto=format&fit=crop"
          alt="Premium Forest"
          className="absolute inset-0 w-full h-full object-cover grayscale-[40%] hover:grayscale-0 transition-all duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
        
        <div className="relative z-10 flex flex-col justify-between p-16 w-full h-full">
           <div className="flex items-center gap-3">
             <div className="w-10 h-10 border border-white/20 flex items-center justify-center backdrop-blur-md">
                <Plane className="w-5 h-5 text-white" />
             </div>
             <span className="text-xl font-bold tracking-[0.3em] uppercase">Traveloop</span>
          </div>

          <div>
            <h2 className="text-5xl font-serif font-black tracking-tighter leading-none mb-6">Join the <br /><span className="italic font-normal">Expedition.</span></h2>
            <p className="text-white/60 font-light tracking-wide max-w-xs">Register your credentials to unlock curated global experiences.</p>
          </div>

          <div className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/40">
             Traveloop Global Access
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-7/12 flex items-center justify-center p-8 sm:p-12 lg:p-20 overflow-y-auto bg-[#0a0a0a] border-l border-white/5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-xl"
        >
          <div className="mb-10">
            <h2 className="text-3xl font-serif font-bold tracking-tight mb-2 italic">Register</h2>
            <p className="text-white/40 font-light text-sm tracking-wide">Provide your details to initiate your profile.</p>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-8 p-4 border border-red-500/20 bg-red-500/5 text-red-400 text-xs font-medium tracking-wide uppercase text-center"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 ml-1">First Name</label>
              <input type="text" name="first_name" value={formData.first_name} onChange={handleChange} className={inputClasses} placeholder="First Name" />
            </div>
            <div className="space-y-2">
              <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 ml-1">Last Name</label>
              <input type="text" name="last_name" value={formData.last_name} onChange={handleChange} className={inputClasses} placeholder="Last Name" />
            </div>

            <div className="space-y-2">
              <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 ml-1">Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} className={inputClasses} placeholder="email@example.com" />
            </div>
            <div className="space-y-2">
              <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 ml-1">Phone</label>
              <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className={inputClasses} placeholder="Phone Number" />
            </div>

            <div className="space-y-2">
              <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 ml-1">City</label>
              <input type="text" name="city" value={formData.city} onChange={handleChange} className={inputClasses} placeholder="Primary City" />
            </div>
            <div className="space-y-2">
              <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 ml-1">Key</label>
              <input type="password" name="password" value={formData.password} onChange={handleChange} className={inputClasses} placeholder="Minimum 8 chars" />
            </div>

            <div className="md:col-span-2 space-y-2">
              <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 ml-1">Preferences</label>
              <textarea name="additional_info" value={formData.additional_info} onChange={handleChange} rows="2" className={inputClasses} placeholder="Travel style, allergies, etc."></textarea>
            </div>

            <div className="md:col-span-2 pt-4">
              <button
                type="submit"
                disabled={!isFormValid}
                className="w-full bg-white text-black font-black uppercase text-[11px] tracking-[0.3em] py-5 rounded-none hover:bg-black hover:text-white hover:border hover:border-white transition-all duration-500 disabled:opacity-20 disabled:cursor-not-allowed group flex items-center justify-center gap-3"
              >
                Create Account
                <div className="w-1 h-1 bg-black group-hover:bg-white rounded-full transition-colors" />
              </button>
            </div>
          </form>

          <div className="mt-10 text-center">
            <p className="text-white/30 text-[10px] font-bold tracking-[0.2em] uppercase">
              Already have access?{' '}
              <Link to="/login" className="text-white hover:underline underline-offset-4">
                Sign In
              </Link>
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
