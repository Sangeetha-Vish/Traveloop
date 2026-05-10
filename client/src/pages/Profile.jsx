import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { User, Mail, MapPin, Phone, Info, LogOut, Edit3, Save, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Profile = () => {
  const { user, logout, updateUser } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    phone_number: '',
    city: '',
    additional_info: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    if (user) {
      setFormData({
        first_name: user.first_name || '',
        last_name: user.last_name || '',
        phone_number: user.phone_number || '',
        city: user.city || '',
        additional_info: user.additional_info || ''
      });
    }
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    const result = await updateUser(formData);
    if (result.success) {
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
      setIsEditing(false);
    } else {
      setMessage({ type: 'error', text: result.msg });
    }
    setLoading(false);
  };

  if (!user) return null;

  const inputClasses = "w-full bg-editorial-cream border border-editorial-gray px-4 py-3 focus:outline-none focus:border-editorial-ink transition-colors font-bold text-lg";

  return (
    <div className="min-h-screen bg-editorial-cream text-editorial-ink font-sans pb-20">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <header className="mb-16 flex justify-between items-end">
          <div>
            <h1 className="text-6xl font-serif font-black tracking-tighter uppercase mb-4">Traveler Profile</h1>
            <p className="text-editorial-gray text-xl font-medium tracking-tight">Manage your personal details and preferences.</p>
          </div>
          {!isEditing && (
            <button 
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 bg-editorial-ink text-editorial-cream px-6 py-3 font-black uppercase text-[10px] tracking-widest hover:opacity-90 transition-all mb-2"
            >
              <Edit3 className="w-4 h-4" /> Edit Profile
            </button>
          )}
        </header>

        {message.text && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mb-8 p-4 border ${message.type === 'success' ? 'border-green-500 bg-green-50 text-green-800' : 'border-red-500 bg-red-50 text-red-800'} font-bold uppercase text-xs tracking-widest text-center`}
          >
            {message.text}
          </motion.div>
        )}

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-editorial-gray shadow-xl p-12 space-y-12"
        >
          {isEditing ? (
            <form onSubmit={handleSubmit} className="space-y-12">
              {/* Edit Bio */}
              <div className="flex items-center gap-8 pb-12 border-b border-editorial-gray/20">
                <div className="w-24 h-24 bg-editorial-ink rounded-full flex items-center justify-center text-editorial-cream">
                  <User className="w-12 h-12" />
                </div>
                <div className="flex-1 grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-editorial-gray mb-2">First Name</label>
                    <input name="first_name" value={formData.first_name} onChange={handleChange} className={inputClasses} />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-editorial-gray mb-2">Last Name</label>
                    <input name="last_name" value={formData.last_name} onChange={handleChange} className={inputClasses} />
                  </div>
                </div>
              </div>

              {/* Edit Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-2 opacity-50 cursor-not-allowed">
                  <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-editorial-gray">
                    <Mail className="w-3 h-3" /> Email Address
                  </label>
                  <p className="text-xl font-bold">{user.email}</p>
                  <p className="text-[8px] uppercase tracking-tighter">Email cannot be changed</p>
                </div>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-editorial-gray">
                    <Phone className="w-3 h-3" /> Phone Number
                  </label>
                  <input name="phone_number" value={formData.phone_number} onChange={handleChange} className={inputClasses} placeholder="Enter phone" />
                </div>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-editorial-gray">
                    <MapPin className="w-3 h-3" /> Base City
                  </label>
                  <input name="city" value={formData.city} onChange={handleChange} className={inputClasses} placeholder="Enter city" />
                </div>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-editorial-gray">
                    <Info className="w-3 h-3" /> Additional Info
                  </label>
                  <textarea name="additional_info" value={formData.additional_info} onChange={handleChange} className={`${inputClasses} h-24 resize-none`} placeholder="Travel style, preferences..." />
                </div>
              </div>

              {/* Edit Actions */}
              <div className="pt-12 border-t border-editorial-gray/20 flex gap-4">
                <button 
                  type="submit"
                  disabled={loading}
                  className="flex items-center gap-3 bg-editorial-ink text-editorial-cream px-8 py-4 font-black uppercase text-[10px] tracking-widest hover:opacity-90 transition-all disabled:opacity-50"
                >
                  <Save className="w-4 h-4" /> {loading ? 'Saving...' : 'Save Changes'}
                </button>
                <button 
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="flex items-center gap-3 border border-editorial-gray px-8 py-4 font-black uppercase text-[10px] tracking-widest hover:bg-editorial-cream transition-all"
                >
                  <X className="w-4 h-4" /> Cancel
                </button>
              </div>
            </form>
          ) : (
            <>
              {/* User Bio Section */}
              <div className="flex items-center gap-8 pb-12 border-b border-editorial-gray/20">
                <div className="w-24 h-24 bg-editorial-ink rounded-full flex items-center justify-center text-editorial-cream">
                  <User className="w-12 h-12" />
                </div>
                <div>
                  <h2 className="text-4xl font-serif font-bold tracking-tight">{user.first_name} {user.last_name}</h2>
                  <p className="text-editorial-gray font-black tracking-widest uppercase text-xs mt-1">Adventurer since {new Date(user.created_at).getFullYear() || '2024'}</p>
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
            </>
          )}
        </motion.div>
      </main>
    </div>
  );
};

export default Profile;
