import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Plus, Plane, MapPin, Calendar, ArrowRight, Edit3, Trash2, Users, Share2 } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../utils/api';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  const cityImages = {
    'Paris': 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
    'Kyoto': 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
    'Bali': 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    'Rome': 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80'
  };

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const res = await api.get('/trips');
        setTrips(res.data);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch trips', err);
        setLoading(false);
      }
    };
    fetchTrips();
  }, []);

    const handleDelete = async (e, tripId) => {
      e.stopPropagation();
      if (window.confirm('Are you sure you want to delete this trip?')) {
        try {
          await api.delete(`/trips/${tripId}`);
          setTrips(trips.filter(t => t.id !== tripId));
        } catch (err) {
          console.error('Failed to delete trip', err);
        }
      }
    };

    const handleShare = (e) => {
      e.stopPropagation();
      const url = `${window.location.origin}/trip-summary`; // Simplified for now
      navigator.clipboard.writeText(url);
      alert('Link copied to clipboard!');
    };

  return (
    <div className="min-h-screen bg-editorial-cream text-editorial-ink font-sans">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <header className="mb-12 flex justify-between items-end">
            <div>
              <h1 className="text-5xl font-serif font-black tracking-tighter uppercase leading-none mb-3">
                My Journeys 
              </h1>
              <p className="text-editorial-gray text-lg font-medium tracking-tight uppercase">History & Future: Your curated adventures.</p>
            </div>
            <button 
              onClick={() => navigate('/plan-trip')}
              className="hidden md:flex items-center gap-3 bg-editorial-ink text-editorial-cream px-8 py-4 font-black uppercase text-[9px] tracking-widest hover:bg-black transition-all"
            >
              <Plus className="w-4 h-4" />
              Plan New Trip
            </button>
          </header>

          {loading ? (
             <div className="h-64 flex items-center justify-center"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-editorial-ink"></div></div>
          ) : trips.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {trips.map((trip) => (
                <div 
                  key={trip.id}
                  className="group relative aspect-[2/2.5] overflow-hidden border border-editorial-ink cursor-pointer bg-white"
                  onClick={() => navigate(`/trip-summary/${trip.id}`)}
                >
                  <img 
                    src={cityImages[trip.city_name] || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80'} 
                    alt={trip.city_name} 
                    className="absolute inset-0 w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  
                  {/* Top Left Icons */}
                  <div className="absolute top-4 left-4 flex gap-2 z-10">
                     <button 
                       onClick={(e) => { e.stopPropagation(); navigate(`/itinerary/${trip.id}`); }}
                       className="w-8 h-8 bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white hover:bg-white/40 transition-all"
                     >
                        <Edit3 className="w-4 h-4" />
                     </button>
                     <button 
                       onClick={(e) => handleDelete(e, trip.id)}
                       className="w-8 h-8 bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white hover:bg-red-500/60 transition-all"
                     >
                        <Trash2 className="w-4 h-4" />
                     </button>
                  </div>

                  <div className="absolute inset-0 p-6 flex flex-col justify-end">
                    <div className="flex items-center gap-2 text-white/60 mb-2">
                       <MapPin className="w-3 h-3" />
                       <span className="text-[9px] font-black uppercase tracking-[0.2em]">{trip.city_name}</span>
                    </div>
                    <h2 className="text-3xl font-serif font-black text-white uppercase tracking-tighter mb-3 leading-none">
                      {trip.title}
                    </h2>
                    <div className="flex flex-col gap-3 text-white/80 border-t border-white/10 pt-3">
                       <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                             <Calendar className="w-3 h-3" />
                             <span className="text-[10px] font-bold">{new Date(trip.start_date).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center gap-2">
                             <Users className="w-3 h-3" />
                             <span className="text-[10px] font-bold">{trip.total_people || 1} People</span>
                          </div>
                       </div>
                       <div className="bg-white/20 backdrop-blur-sm self-start px-2 py-1 border border-white/20">
                          <span className="text-[9px] font-black uppercase tracking-widest text-white">₹{parseFloat(trip.final_price || trip.budget_limit).toLocaleString('en-IN')}</span>
                       </div>
                    </div>
                  </div>

                  {/* Bottom Right Share */}
                  <div className="absolute bottom-6 right-6 z-10">
                     <button 
                       onClick={handleShare}
                       className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white hover:bg-white/40 transition-all"
                     >
                        <Share2 className="w-4 h-4" />
                     </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center p-24 bg-white border-2 border-editorial-ink text-center">
              <Plane className="w-16 h-16 text-editorial-ink mb-8" />
              <h3 className="text-4xl font-serif font-black uppercase mb-4 tracking-tighter">The map is empty</h3>
              <p className="text-editorial-gray max-w-md mx-auto mb-10 text-xl font-medium">
                You haven't planned any dream vacations yet. The world is waiting for your design.
              </p>
              <button onClick={() => navigate('/plan-trip')} className="flex items-center gap-3 bg-editorial-ink text-editorial-cream px-12 py-6 font-black uppercase text-[12px] tracking-[0.2em] hover:bg-black transition-all">
                <Plus className="w-6 h-6" />
                Begin Your First Adventure
              </button>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
};

export default Dashboard;
