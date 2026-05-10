import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Plane, Map, Check, X, CreditCard, Heart, Star } from 'lucide-react';
import api from '../utils/api';

const Itinerary = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [days, setDays] = useState([]);
  
  // Global Preferences
  const [selectedHotelPrice, setSelectedHotelPrice] = useState(6500); // Default Standard
  const [selectedFoodPrice, setSelectedFoodPrice] = useState(1200); // Default Veg
  const [foodPreference, setFoodPreference] = useState('Veg');
  
  // Day-wise Activities
  const [dayActivities, setDayActivities] = useState({});

  const activityImages = {
    'sightseeing': 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
    'surfing': 'https://images.unsplash.com/photo-1502680399488-638598a9d21b?auto=format&fit=crop&w=800&q=80',
    'paragliding': 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80',
    'hotel_Affordable': 'https://images.unsplash.com/photo-1555854816-809d28af3938?auto=format&fit=crop&w=800&q=80',
    'hotel_Standard': 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    'hotel_Luxury': 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80',
    'food_Veg': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&h=400&q=80',
    'food_Non-Veg': 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=400&h=400&q=80'
  };

  useEffect(() => {
    const fetchTrip = async () => {
      try {
        const res = await api.get(`/trips/${id}`);
        setTrip(res.data);
        const start = new Date(res.data.start_date);
        const end = new Date(res.data.end_date);
        const diffDays = Math.ceil(Math.abs(end - start) / (1000 * 60 * 60 * 24)) + 1;
        const daysArr = Array.from({ length: diffDays }, (_, i) => i + 1);
        setDays(daysArr);
        
        if (res.data.activities && res.data.activities.length > 0) {
          // Smart-Edit Persistence
          const initialActivities = {};
          res.data.activities.forEach(act => {
            initialActivities[act.day_number] = {
              sightseeing: act.sightseeing,
              surfing: act.surfing,
              paragliding: act.paragliding,
            };
          });
          setDayActivities(initialActivities);
          setFoodPreference(res.data.activities[0].food_preference || 'Veg');
          setSelectedHotelPrice(parseFloat(res.data.selected_hotel_price) || 6500);
          setSelectedFoodPrice(parseFloat(res.data.selected_food_price) || 1200);
        } else {
          const initialActivities = {};
          daysArr.forEach(day => {
            initialActivities[day] = {
              sightseeing: false,
              surfing: false,
              paragliding: false,
            };
          });
          setDayActivities(initialActivities);
        }
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch trip', err);
        setLoading(false);
      }
    };
    fetchTrip();
  }, [id]);

  const toggleActivity = (day, actId) => {
    setDayActivities(prev => ({
      ...prev,
      [day]: { ...prev[day], [actId]: !prev[day][actId] }
    }));
  };

  const calculateTotal = useMemo(() => {
    if (!days.length) return 0;
    const baseDaily = selectedHotelPrice + selectedFoodPrice;
    const baseTotal = days.length * baseDaily;
    
    let activityTotal = 0;
    Object.values(dayActivities).forEach(acts => {
      if (acts.sightseeing) activityTotal += 1500;
      if (acts.surfing) activityTotal += 4500;
      if (acts.paragliding) activityTotal += 5500;
    });
    
    return baseTotal + activityTotal;
  }, [days, selectedHotelPrice, selectedFoodPrice, dayActivities]);

  const handleConfirm = async () => {
    try {
      const activitiesData = Object.entries(dayActivities).map(([day, acts]) => {
        let cost = 0;
        if (acts.sightseeing) cost += 1500;
        if (acts.surfing) cost += 4500;
        if (acts.paragliding) cost += 5500;
        return {
          day_number: parseInt(day),
          ...acts,
          food_preference: foodPreference,
          selected_hotel_tier: selectedHotelPrice === 2500 ? 'Affordable' : selectedHotelPrice === 6500 ? 'Standard' : 'Luxury',
          cost_in_inr: cost
        };
      });

      await api.post(`/trips/${id}/confirm`, {
        budget_limit: calculateTotal,
        total_days: days.length,
        selected_hotel_price: selectedHotelPrice,
        selected_food_price: selectedFoodPrice,
        activities: activitiesData
      });
      navigate(`/trip-summary/${id}`);
    } catch (err) {
      console.error('Failed to confirm trip', err);
    }
  };

  if (loading || !trip) return <div className="min-h-screen bg-editorial-cream flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-editorial-ink"></div></div>;

  return (
    <div className="min-h-screen bg-editorial-cream text-editorial-ink font-sans pb-40 relative">
      <button onClick={() => navigate('/')} className="fixed top-6 right-6 z-[70] p-4 text-editorial-ink hover:scale-110 transition-transform bg-editorial-cream/50 backdrop-blur-sm">
        <X className="w-10 h-10 font-light" />
      </button>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <header className="mb-20">
          <h1 className="text-6xl md:text-8xl font-serif font-black tracking-tighter mb-4 leading-none uppercase">Master Planner</h1>
          <p className="text-editorial-gray text-xl font-medium tracking-tight uppercase">Trip Architect: Designing your journey to {trip.city_name}.</p>
        </header>

        {/* SECTION I: Stay Preferences (3:2 Cards) */}
        <section className="mb-24">
          <h2 className="text-2xl font-bold tracking-tight mb-8 text-editorial-ink uppercase">1. Select Your Base</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { label: 'Affordable', price: 2500, img: activityImages['hotel_Affordable'] },
              { label: 'Standard', price: 6500, img: activityImages['hotel_Standard'] },
              { label: 'Luxury', price: 18000, img: activityImages['hotel_Luxury'] }
            ].map(tier => (
              <div 
                key={tier.label}
                onClick={() => setSelectedHotelPrice(tier.price)}
                className={`group relative aspect-[3/2] cursor-pointer overflow-hidden transition-all duration-300 ${
                  selectedHotelPrice === tier.price ? 'border-[3px] border-editorial-ink scale-[1.02] shadow-2xl' : 'border border-editorial-gray opacity-80'
                }`}
              >
                <img src={tier.img} alt={tier.label} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <h4 className="text-2xl font-serif font-bold text-white uppercase">{tier.label}</h4>
                  <p className="text-xs font-black text-white/80 uppercase mt-1">₹{tier.price.toLocaleString('en-IN')} / Night</p>
                </div>
                {selectedHotelPrice === tier.price && (
                  <div className="absolute top-4 right-4 w-6 h-6 bg-editorial-ink text-white rounded-full flex items-center justify-center"><Check className="w-4 h-4" /></div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* SECTION II: Dietary Preference (Circular) */}
        <section className="mb-24">
          <h2 className="text-2xl font-bold tracking-tight mb-12 text-[#0A5C5A] uppercase">2. Culinary Direction</h2>
          <div className="flex justify-center gap-16">
            {[
              { id: 'Veg', img: activityImages['food_Veg'] },
              { id: 'Non-Veg', img: activityImages['food_Non-Veg'] }
            ].map(pref => (
              <div key={pref.id} className="text-center group cursor-pointer" onClick={() => setFoodPreference(pref.id)}>
                <div className={`w-40 h-40 rounded-full overflow-hidden border-2 transition-all duration-500 mb-6 ${
                  foodPreference === pref.id ? 'border-editorial-ink scale-110 shadow-2xl' : 'border-editorial-gray grayscale hover:grayscale-0'
                }`}>
                  <img src={pref.img} alt={pref.id} className="w-full h-full object-cover" />
                </div>
                <h4 className="text-lg font-bold tracking-widest uppercase">{pref.id}</h4>
                {foodPreference === pref.id && (
                   <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="mt-2 flex justify-center text-editorial-ink"><Check className="w-5 h-5" /></motion.div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* SECTION III: Daily Activities (3:2 Santorini Cards) */}
        <section>
          <h2 className="text-2xl font-bold tracking-tight mb-12 text-[#B45309] uppercase">3. Experiences</h2>
          <div className="space-y-24">
            {days.map(dayNum => (
              <div key={dayNum} className="space-y-8">
                <div className="flex items-center gap-4 border-b border-editorial-ink pb-4">
                  <span className="text-4xl font-serif font-black opacity-20">0{dayNum}</span>
                  <h3 className="text-xl font-serif font-bold uppercase">Daily Adventures</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    { id: 'sightseeing', label: 'Sightseeing', price: 1500 },
                    { id: 'surfing', label: 'Surfing', price: 4500 },
                    { id: 'paragliding', label: 'Paragliding', price: 5500 }
                  ].map(act => (
                    <div 
                      key={act.id}
                      onClick={() => toggleActivity(dayNum, act.id)}
                      className={`group relative aspect-[3/2] cursor-pointer overflow-hidden transition-all duration-300 ${
                        dayActivities[dayNum]?.[act.id] ? 'border-[3px] border-[#B45309] scale-[1.02]' : 'border border-editorial-gray'
                      }`}
                    >
                      <img src={activityImages[act.id]} alt={act.label} className="absolute inset-0 w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0" />
                      <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30" />
                      <div className="absolute inset-0 p-6 flex flex-col justify-end">
                        <h5 className="text-xl font-serif font-bold text-white uppercase">{act.label}</h5>
                        <p className="text-[8px] font-black text-white/60 uppercase mt-1">₹{act.price.toLocaleString('en-IN')}</p>
                      </div>
                      {dayActivities[dayNum]?.[act.id] && (
                        <div className="absolute top-4 right-4 w-6 h-6 bg-[#B45309] text-white rounded-full flex items-center justify-center shadow-xl"><Check className="w-4 h-4" /></div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Sticky Pricing Strip */}
      <footer className="fixed bottom-0 left-0 right-0 bg-editorial-ink text-editorial-cream z-[60] shadow-[0_-10px_50px_rgba(0,0,0,0.5)]">
        <div className="max-w-7xl mx-auto px-6 h-28 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-2">Total Trip Estimate</p>
            <h3 className="text-5xl font-serif font-black">₹{calculateTotal.toLocaleString('en-IN')}</h3>
          </div>
          <button 
            onClick={handleConfirm}
            className="flex items-center gap-4 bg-editorial-cream text-editorial-ink px-12 py-6 font-black uppercase text-[12px] tracking-[0.3em] hover:bg-white transition-all shadow-xl"
          >
            <CreditCard className="w-6 h-6" />
            Finalize Trip
          </button>
        </div>
      </footer>
    </div>
  );
};

export default Itinerary;
