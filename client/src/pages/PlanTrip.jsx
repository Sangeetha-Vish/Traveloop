import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plane, ArrowLeft, ArrowRight, Loader2, MapPin } from 'lucide-react';
import CitySearch from '../components/Wizard/CitySearch';
import api from '../utils/api';

const PlanTrip = () => {
  const [searchParams] = useSearchParams();
  const cityParam = searchParams.get('city');
  
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    start_date: '',
    end_date: '',
    description: '',
    total_people: 1,
  });
  const [selectedCity, setSelectedCity] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const cityImages = {
    'Paris': 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80',
    'Kyoto': 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
    'Bali': 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    'Rome': 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=1200&q=80'
  };

  useEffect(() => {
    if (cityParam) {
      // Logic to pre-select city could go here, but for now we'll just store the name
      // or fetch the city object if needed. 
      // Simplified for this demo:
      setSelectedCity({ name: cityParam, country: 'Destination' });
    }
  }, [cityParam]);

  const today = new Date().toISOString().split('T')[0];

  const handleNext = () => {
    setError('');
    if (step === 1) {
      if (!formData.title || !formData.start_date || !formData.end_date || !formData.total_people) {
        setError('Please fill in all required fields.');
        return;
      }
      if (new Date(formData.end_date) <= new Date(formData.start_date)) {
        setError('End date must be after start date.');
        return;
      }
    }
    setStep((prev) => prev + 1);
  };

  const handleBack = () => {
    setError('');
    setStep((prev) => prev - 1);
  };

  const handleSubmit = async () => {
    if (!selectedCity) {
      setError('Please select a destination.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const payload = { ...formData, city_id: selectedCity.id || 1 }; // Fallback for demo
      const res = await api.post('/trips', payload);
      setLoading(false);
      navigate(`/itinerary/${res.data.id}`);
    } catch (err) {
      setError(err.response?.data?.errors?.[0]?.msg || 'Failed to create trip');
      setLoading(false);
    }
  };

  const inputClasses = "w-full bg-editorial-cream border-b border-editorial-ink px-0 py-4 focus:outline-none focus:border-black transition-colors placeholder-editorial-gray/40 font-bold text-xl";

  return (
    <div className="min-h-screen bg-editorial-cream text-editorial-ink font-sans flex flex-col">
      <nav className="border-b border-editorial-gray bg-editorial-cream/90 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <button onClick={() => navigate('/')} className="flex items-center gap-3">
              <Plane className="w-6 h-6 text-editorial-ink" />
              <span className="text-xl font-black tracking-tighter text-editorial-ink uppercase">TRAVELOOP</span>
            </button>
            <span className="text-[10px] font-black tracking-[0.2em] uppercase text-editorial-gray">New Itinerary</span>
          </div>
        </div>
      </nav>

      <main className="flex-1 flex flex-col items-center py-12 px-4">
        {selectedCity && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-3xl aspect-[21/9] relative mb-12 overflow-hidden rounded-sm shadow-xl"
          >
            <img 
              src={cityImages[selectedCity.name] || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80'} 
              alt={selectedCity.name}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/70 mb-2">Selected Destination</p>
              <h2 className="text-5xl font-serif font-bold text-white leading-none">{selectedCity.name}</h2>
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-3xl bg-white border border-editorial-gray p-8 md:p-16"
        >
          <div className="mb-12 flex gap-4">
            <div className={`h-[2px] flex-1 transition-colors ${step >= 1 ? 'bg-editorial-ink' : 'bg-editorial-gray/20'}`} />
            <div className={`h-[2px] flex-1 transition-colors ${step >= 2 ? 'bg-editorial-ink' : 'bg-editorial-gray/20'}`} />
          </div>

          <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight mb-4 leading-none">Trip Details</h2>
          <p className="text-editorial-gray font-medium mb-12">
            {step === 1 ? 'Let us start with the timeline.' : 'Where are we heading?'}
          </p>

          {error && (
            <div className="mb-8 p-4 border border-editorial-ink bg-red-50 text-red-800 text-[10px] font-black uppercase tracking-widest">
              {error}
            </div>
          )}

          <div className="min-h-[300px]">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-12"
              >
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-black text-editorial-gray mb-1">Itinerary Name</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. My Summer Escape"
                    className={inputClasses}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-12">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-black text-editorial-gray mb-1">Check-In</label>
                    <input
                      type="date"
                      value={formData.start_date}
                      onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                      className={inputClasses}
                      min={today}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-black text-editorial-gray mb-1">Check-Out</label>
                    <input
                      type="date"
                      value={formData.end_date}
                      onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                      className={inputClasses}
                      min={formData.start_date || today}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-black text-editorial-gray mb-1">Group Size (People)</label>
                  <input
                    type="number"
                    value={formData.total_people}
                    onChange={(e) => setFormData({ ...formData, total_people: parseInt(e.target.value) })}
                    placeholder="1"
                    min="1"
                    className={inputClasses}
                  />
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-12"
              >
                {!cityParam && <CitySearch onSelect={setSelectedCity} />}

                {selectedCity && (
                  <div className="flex items-center gap-6 p-8 border border-editorial-ink bg-editorial-cream">
                    <MapPin className="w-8 h-8 text-editorial-ink" />
                    <div>
                      <h4 className="text-3xl font-serif font-bold tracking-tight">{selectedCity.name}</h4>
                      <p className="text-editorial-gray font-black tracking-[0.2em] uppercase text-[10px] mt-1">{selectedCity.country}</p>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-black text-editorial-gray mb-2 mt-4">Notes (Optional)</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Any specific vibes or places you have in mind?"
                    className="w-full bg-editorial-cream border border-editorial-gray px-6 py-4 focus:outline-none focus:border-editorial-ink transition-colors font-medium text-lg resize-none rounded-none"
                    rows="4"
                  />
                </div>
              </motion.div>
            )}
          </div>

          <div className="flex justify-between mt-16 pt-8 border-t border-editorial-gray/20">
            {step === 2 ? (
              <button onClick={handleBack} className="flex items-center gap-2 font-black uppercase text-[10px] tracking-widest hover:text-editorial-gray transition-colors">
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
            ) : (
              <div /> 
            )}

            {step === 1 ? (
              <button onClick={handleNext} className="flex items-center gap-3 bg-editorial-ink hover:bg-black text-editorial-cream px-12 py-5 font-black uppercase text-[10px] tracking-widest transition-all">
                Next <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button onClick={handleSubmit} disabled={loading} className="flex items-center gap-3 bg-editorial-ink hover:bg-black text-editorial-cream px-12 py-5 font-black uppercase text-[10px] tracking-widest transition-all disabled:opacity-50">
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Create Itinerary'}
              </button>
            )}
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default PlanTrip;
