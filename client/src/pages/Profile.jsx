import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { User, Mail, MapPin, Phone, Info, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-editorial-cream text-editorial-ink font-sans pb-20">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <header className="mb-16">
          <h1 className="text-6xl font-serif font-black tracking-tighter uppercase mb-4">Traveler Profile</h1>
          <p className="text-editorial-gray text-xl font-medium tracking-tight">Manage your personal details and preferences.</p>
        </header>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-editorial-gray shadow-xl p-12 space-y-12"
        >
          {/* User Bio Section */}
          <div className="flex items-center gap-8 pb-12 border-b border-editorial-gray/20">
            <div className="w-24 h-24 bg-editorial-ink rounded-full flex items-center justify-center text-editorial-cream">
              <User className="w-12 h-12" />
            </div>
            <div>
              <h2 className="text-4xl font-serif font-bold tracking-tight">{user.first_name} {user.last_name}</h2>
              <p className="text-editorial-gray font-black tracking-widest uppercase text-xs mt-1">Adventurer since {new Date(user.created_at).getFullYear()}</p>
            </div>
          </div>

          {/* Contact Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-editorial-gray">
                <Mail className="w-3 h-3" /> Email Address
              </label>
              <p className="text-xl font-bold">{user.email}</p>
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-editorial-gray">
                <Phone className="w-3 h-3" /> Phone Number
              </label>
              <p className="text-xl font-bold">{user.phone_number || 'Not Provided'}</p>
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-editorial-gray">
                <MapPin className="w-3 h-3" /> Base City
              </label>
              <p className="text-xl font-bold">{user.city || 'Not Provided'}</p>
            </div>
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-editorial-gray">
                <Info className="w-3 h-3" /> Additional Info
              </label>
              <p className="text-lg font-medium text-editorial-gray leading-relaxed">
                {user.additional_info || 'No extra information provided.'}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="pt-12 border-t border-editorial-gray/20">
            <button 
              onClick={handleLogout}
              className="flex items-center gap-3 bg-red-50 text-red-800 px-8 py-4 font-black uppercase text-[10px] tracking-widest hover:bg-red-100 transition-all"
            >
              <LogOut className="w-4 h-4" /> Sign Out from Traveloop
            </button>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Profile;
