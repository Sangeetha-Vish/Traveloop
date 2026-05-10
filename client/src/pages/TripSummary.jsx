import { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, useAnimation } from 'framer-motion';
import { Plane, Calendar, Clock, Users, Check, Share2, Edit3, MapPin } from 'lucide-react';
import api from '../utils/api';

const TripSummary = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [people, setPeople] = useState(1);
  const priceControls = useAnimation();
  const [copied, setCopied] = useState(false);

  const cityImages = {
    'Paris': 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
    'Kyoto': 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
    'Bali': 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    'Rome': 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80'
  };

  const activityImages = {
    'sightseeing': 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
    'surfing': 'https://images.unsplash.com/photo-1502680399488-638598a9d21b?auto=format&fit=crop&w=800&q=80',
    'paragliding': 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=800&q=80',
    'hotel': 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    'food': 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80'
  };

  useEffect(() => {
    const fetchTrip = async () => {
      try {
        const res = await api.get(`/trips/${id}`);
        setTrip(res.data);
        setPeople(res.data.total_people || 1);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch trip summary', err);
        setLoading(false);
      }
    };
    fetchTrip();
  }, [id]);

  const calculateFinalTotal = useMemo(() => {
    if (!trip) return 0;
    const baseDaily = parseFloat(trip.selected_hotel_price) + parseFloat(trip.selected_food_price);
    const totalDaily = baseDaily * trip.total_days;
    
    let activityTotal = 0;
    trip.activities.forEach(act => {
      if (act.sightseeing) activityTotal += 1500;
      if (act.surfing) activityTotal += 4500;
      if (act.paragliding) activityTotal += 5500;
    });

    return people * (totalDaily + activityTotal);
  }, [trip, people]);

  useEffect(() => {
    if (trip) {
      priceControls.start({
        scale: [1, 1.05, 1],
        transition: { duration: 0.3 }
      });
    }
  }, [people, priceControls]);

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleEdit = () => {
    navigate(`/itinerary/${id}`);
  };

  if (loading || !trip) return <div className="min-h-screen bg-editorial-cream flex items-center justify-center"><div className="animate-spin rounded-full h-10 w-10 border-b-2 border-editorial-ink"></div></div>;

  return (
    <div className="min-h-screen bg-editorial-cream text-editorial-ink font-sans pb-40">
      {/* Header Banner */}
      <div className="relative h-[35vh] w-full overflow-hidden border-b border-editorial-ink">
        <img src={cityImages[trip.city_name] || cityImages['Paris']} alt={trip.city_name} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col justify-end p-8 max-w-6xl mx-auto w-full">
           <h1 className="text-5xl md:text-7xl font-serif font-black text-white tracking-tighter leading-none uppercase mb-6 shadow-sm">{trip.city_name} Adventure</h1>
           <div className="flex gap-3">
              <button onClick={copyLink} className="flex items-center gap-2 bg-white text-editorial-ink px-6 py-3 font-black uppercase text-[9px] tracking-widest hover:bg-editorial-cream transition-all border border-editorial-ink">
                <Share2 className="w-3.5 h-3.5" /> {copied ? 'Copied' : 'Copy Link'}
              </button>
              <button onClick={handleEdit} className="flex items-center gap-2 bg-editorial-ink text-editorial-cream px-6 py-3 font-black uppercase text-[9px] tracking-widest hover:opacity-90 transition-all border border-editorial-ink">
                <Edit3 className="w-3.5 h-3.5" /> Edit Journey
              </button>
           </div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Multiplier Card - Reduced Size */}
        <div className="mb-16 max-w-2xl">
          <div className="bg-[#FDFCF6] border border-editorial-ink p-6 flex items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <Users className="w-6 h-6" />
              <div>
                 <h4 className="text-lg font-bold tracking-tight uppercase">Group Multiplier</h4>
                 <p className="text-[8px] font-black tracking-widest opacity-40 uppercase">Travelers</p>
              </div>
            </div>
            <div className="flex items-center gap-6 bg-white border border-editorial-ink p-2 px-4">
              <button onClick={() => setPeople(Math.max(1, people - 1))} className="text-2xl font-light hover:text-editorial-gray">-</button>
              <span className="text-3xl font-serif font-black min-w-[40px] text-center">{people}</span>
              <button onClick={() => setPeople(people + 1)} className="text-2xl font-light hover:text-editorial-gray">+</button>
            </div>
          </div>
        </div>

        {/* SECTION: STAY */}
        <div className="mb-16">
          <h2 className="text-2xl font-serif font-black uppercase tracking-tighter mb-8 border-b-2 border-editorial-ink inline-block pb-1">Primary Residence</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             <div className="aspect-[3/2] relative overflow-hidden cursor-default border border-editorial-ink group">
                <img src={activityImages['hotel']} alt="Stay" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                  <h4 className="text-xl font-serif font-bold uppercase mb-0.5">{trip.selected_hotel_tier || 'Standard'} Tier</h4>
                  <p className="text-[9px] font-black tracking-widest opacity-80 uppercase">₹{parseFloat(trip.selected_hotel_price).toLocaleString('en-IN')} / Night</p>
                </div>
             </div>
          </div>
        </div>

        {/* SECTION: FOOD */}
        <div className="mb-16">
          <h2 className="text-2xl font-serif font-black uppercase tracking-tighter mb-8 border-b-2 border-editorial-ink inline-block pb-1">Dietary Direction</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             <div className="aspect-[3/2] relative overflow-hidden cursor-default border border-editorial-ink group">
                <img src={activityImages['food']} alt="Food" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                  <h4 className="text-xl font-serif font-bold uppercase mb-0.5">{trip.activities[0]?.food_preference || 'Veg'} Menu</h4>
                  <p className="text-[9px] font-black tracking-widest opacity-80 uppercase">Standard 3-Meal Design</p>
                </div>
             </div>
          </div>
        </div>

        {/* SECTION: ACTIVITIES */}
        <div className="mb-16">
          <h2 className="text-2xl font-serif font-black uppercase tracking-tighter mb-8 border-b-2 border-editorial-ink inline-block pb-1">Curated Experiences</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {trip.activities.flatMap((day, dIdx) => {
                const acts = [
                  day.sightseeing && { id: 'sightseeing', label: 'Sightseeing', price: 1500 },
                  day.surfing && { id: 'surfing', label: 'Surfing', price: 4500 },
                  day.paragliding && { id: 'paragliding', label: 'Paragliding', price: 5500 }
                ].filter(Boolean);

                return acts.map((act, aIdx) => (
                  <div key={`${dIdx}-${act.id}`} className="aspect-[3/2] relative overflow-hidden cursor-default border border-editorial-ink group">
                    <img src={activityImages[act.id]} alt={act.label} className="absolute inset-0 w-full h-full object-cover grayscale-[20%]" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                      <p className="text-[8px] font-black uppercase tracking-[0.3em] mb-1 text-white/60">Day {day.day_number}</p>
                      <h4 className="text-xl font-serif font-bold uppercase mb-0.5">{act.label}</h4>
                      <p className="text-[9px] font-black tracking-widest opacity-80 uppercase">₹{act.price.toLocaleString('en-IN')}</p>
                    </div>
                    <div className="absolute top-4 right-4">
                       <div className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
                          <Check className="w-3 h-3 text-white" />
                       </div>
                    </div>
                  </div>
                ));
             })}
          </div>
        </div>
      </main>

      {/* Sticky Pricing footer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-editorial-ink text-editorial-cream z-[60] shadow-[0_-5px_30px_rgba(0,0,0,0.5)]">
        <div className="max-w-6xl mx-auto px-6 h-24 flex items-center justify-between">
          <div>
            <p className="text-[9px] font-black uppercase tracking-widest opacity-50 mb-1">Grand Total for {people} People</p>
            <motion.h3 animate={priceControls} className="text-4xl font-serif font-black">
              ₹{calculateFinalTotal.toLocaleString('en-IN')}
            </motion.h3>
          </div>
          <button 
            onClick={async () => {
              await api.put(`/trips/${id}/budget`, { total_people: people, final_price: calculateFinalTotal });
              navigate('/dashboard');
            }}
            className="bg-editorial-cream text-editorial-ink px-10 py-5 font-black uppercase text-[10px] tracking-[0.3em] hover:bg-white transition-all border border-editorial-cream shadow-xl"
          >
            Confirm & Save Final
          </button>
        </div>
      </footer>
    </div>
  );
};

export default TripSummary;
