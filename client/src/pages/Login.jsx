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
      <div className="hidden lg:flex lg:w-1/2 relative bg-editorial-cream">
        <img
          src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2000&auto=format&fit=crop"
          alt="Aviation view"
          className="absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-90"
        />
        <div className="absolute inset-0 bg-amber-900/10 mix-blend-overlay" />
        <div className="relative z-10 flex flex-col justify-end p-16 w-full pb-24">
          <h1 className="text-6xl font-bold tracking-tight mb-4 text-editorial-cream">Your Next Adventure Awaits.</h1>
          <p className="text-xl text-editorial-cream/90 font-serif">Join Traveloop and seamlessly manage your journeys around the globe.</p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24">
        <motion.div
          className="w-full max-w-md"
          animate={isShaking ? { x: [-10, 10, -10, 10, 0] } : {}}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center gap-3 mb-12">
            <Plane className="w-8 h-8 text-editorial-ink" />
            <span className="text-2xl font-bold tracking-tight">TRAVELOOP</span>
          </div>

          <h2 className="text-4xl font-bold tracking-tight mb-3">Welcome Back</h2>
          <p className="text-editorial-gray mb-10 text-lg">Please enter your details to sign in.</p>

          {error && (
            <div className="mb-6 p-4 border border-editorial-ink bg-red-50 text-red-800 rounded-none text-sm font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-2 text-editorial-ink">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClasses}
                placeholder="Enter your email"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-editorial-ink">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={inputClasses}
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              disabled={!isFormValid}
              className="w-full bg-editorial-ink hover:bg-black text-editorial-cream font-bold tracking-tight py-4 rounded-none transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-8 text-lg"
            >
              Sign In
            </button>
          </form>

          <p className="mt-8 text-center text-editorial-gray font-medium">
            Don't have an account?{' '}
            <Link to="/register" className="text-editorial-ink font-bold hover:underline">
              Sign up
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
