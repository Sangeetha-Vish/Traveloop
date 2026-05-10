import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plane, Plus } from 'lucide-react';
import api from '../utils/api';

const Landing = () => {
  const [destinations, setDestinations] = useState([]);
  const navigate = useNavigate();

  const cityImages = {
    'Paris': 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
    'Kyoto': 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80',
    'Bali': 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
    'Rome': 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=800&q=80'
  };

  useEffect(() => {
    const fetchCities = async () => {
      try {
        const res = await api.get('/cities');
        setDestinations(res.data);
      } catch (err) {
        console.error('Failed to fetch cities', err);
      }
    };
    fetchCities();
  }, []);

  return (
    <div className="min-h-screen bg-editorial-cream text-editorial-ink font-sans pb-20 overflow-x-hidden">
      {/* Hero Section */}
      <div className="relative h-[80vh] w-full flex items-center justify-center overflow-hidden border-b border-editorial-gray">
        {/* Background Image */}
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat scale-105"
          style={{ backgroundImage: 'url(/banner.png)' }}
        >
          <div className="absolute inset-0 bg-black/30" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex flex-col items-center text-center px-4 w-full max-w-7xl">
          <div className="flex items-center gap-3 mb-8 text-white/90">
            <Plane className="w-5 h-5" />
            <span className="text-[10px] font-black tracking-[0.4em] uppercase">The Traveloop Editorial</span>
          </div>
          
          <div className="relative w-full flex justify-center mb-10">
            <h1 
              className="text-6xl md:text-8xl lg:text-9xl font-serif font-black text-white tracking-tighter leading-none"
              style={{ textShadow: '0 2px 20px rgba(0,0,0,0.4)' }}
            >
              TRAVELOOP
            </h1>
          </div>

          <p className="text-white text-[10px] md:text-sm font-black tracking-[0.8em] md:tracking-[1em] uppercase opacity-80">
            Dream • Plan • Explore • Repeat
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <header className="mb-16">
          <h2 className="text-2xl md:text-4xl font-serif font-bold text-editorial-ink mb-2 tracking-tight">Curated Escapes</h2>
          <p className="text-editorial-gray text-sm md:text-base font-medium tracking-tight">Hand-picked destinations for the modern traveler.</p>
        </header>

        {/* Santorini Style Horizontal Scroll Gallery */}
        <div className="flex overflow-x-auto gap-8 pb-12 snap-x snap-mandatory no-scrollbar -mx-4 px-4 md:mx-0 md:px-0">
          {destinations.map((city) => (
            <div 
              key={city.id}
              onClick={() => navigate(`/plan-trip?city=${city.name}`)}
              className="flex-none w-[300px] md:w-[400px] aspect-[4/5] snap-center relative group cursor-pointer overflow-hidden rounded-sm"
            >
              {/* Card Image */}
              <img 
                src={cityImages[city.name] || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80'} 
                alt={city.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              
              {/* Content Overlay */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/70 mb-2">
                    {city.country}
                  </p>
                  <h3 className="text-4xl font-serif font-bold text-white mb-4 leading-none">
                    {city.name}
                  </h3>
                  <div className="flex items-center justify-between pt-4 border-t border-white/20">
                    <span className="text-[10px] font-black text-white/60 uppercase tracking-widest">Starts from</span>
                    <span className="text-xl font-bold text-white">₹{Math.round(city.avg_cost_per_day * 80).toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Action Button */}
      <button
        onClick={() => navigate('/plan-trip')}
        className="fixed bottom-10 right-10 w-16 h-16 bg-editorial-ink rounded-full flex items-center justify-center text-editorial-cream shadow-2xl hover:scale-110 active:scale-95 transition-all z-[100]"
      >
        <Plus className="w-8 h-8" />
      </button>
    </div>
  );
};

export default Landing;
