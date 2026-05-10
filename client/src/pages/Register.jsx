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
      navigate('/dashboard');
    } else {
      setError(result.msg);
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
    }
  };

  const inputClasses = "w-full bg-editorial-cream border border-editorial-gray rounded-none px-4 py-3 focus:outline-none focus:border-editorial-ink transition-colors placeholder-editorial-gray/60";

  return (
    <div className="flex min-h-screen bg-editorial-cream text-editorial-ink">
      {/* Left Side - Image */}
      <div className="hidden lg:flex lg:w-5/12 relative bg-editorial-cream">
        <img
          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2000&auto=format&fit=crop"
          alt="Aviation view"
          className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-90"
        />
        <div className="absolute inset-0 bg-amber-900/10 mix-blend-overlay" />
        <div className="relative z-10 flex flex-col justify-end p-16 w-full pb-24">
          <h1 className="text-6xl font-bold tracking-tight mb-4 text-editorial-cream">Start Your Journey.</h1>
          <p className="text-xl text-editorial-cream/90 font-serif">Create an account to start planning your dream trips today.</p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-7/12 flex items-center justify-center p-8 sm:p-12 lg:p-24 overflow-y-auto">
        <motion.div
          className="w-full max-w-2xl"
          animate={isShaking ? { x: [-10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center gap-3 mb-12">
            <Plane className="w-8 h-8 text-editorial-ink" />
            <span className="text-2xl font-bold tracking-tight">TRAVELOOP</span>
          </div>

          <h2 className="text-4xl font-bold tracking-tight mb-3">Create Account</h2>
          <p className="text-editorial-gray mb-10 text-lg">Enter your details to get started.</p>

          {error && (
            <div className="mb-6 p-4 border border-editorial-ink bg-red-50 text-red-800 rounded-none text-sm font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-2 text-editorial-ink">First Name</label>
                <input type="text" name="first_name" value={formData.first_name} onChange={handleChange} className={inputClasses} placeholder="John" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-editorial-ink">Last Name</label>
                <input type="text" name="last_name" value={formData.last_name} onChange={handleChange} className={inputClasses} placeholder="Doe" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-2 text-editorial-ink">Email Address</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} className={inputClasses} placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-editorial-ink">Phone Number</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className={inputClasses} placeholder="+1 (555) 000-0000" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold mb-2 text-editorial-ink">City</label>
                <input type="text" name="city" value={formData.city} onChange={handleChange} className={inputClasses} placeholder="New York" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2 text-editorial-ink">Password</label>
                <input type="password" name="password" value={formData.password} onChange={handleChange} className={inputClasses} placeholder="••••••••" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold mb-2 text-editorial-ink">Additional Info</label>
              <textarea name="additional_info" value={formData.additional_info} onChange={handleChange} rows="3" className={inputClasses} placeholder="Any travel preferences?"></textarea>
            </div>

            <button
              type="submit"
              disabled={!isFormValid}
              className="w-full bg-editorial-ink hover:bg-black text-editorial-cream font-bold tracking-tight py-4 rounded-none transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-8 text-lg"
            >
              Sign Up
            </button>
          </form>

          <p className="mt-8 text-center text-editorial-gray font-medium">
            Already have an account?{' '}
            <Link to="/login" className="text-editorial-ink font-bold hover:underline">
              Sign in
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
