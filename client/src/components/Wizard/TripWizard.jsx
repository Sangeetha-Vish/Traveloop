import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ArrowLeft, Loader2, MapPin } from 'lucide-react';
import CitySearch from './CitySearch';
import api from '../../utils/api';
import { useNavigate } from 'react-router-dom';

const TripWizard = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    start_date: '',
    end_date: '',
    description: '',
    budget_limit: ''
  });
  const [selectedCity, setSelectedCity] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleNext = () => {
    setError('');
    if (step === 1) {
      if (!formData.title || !formData.start_date || !formData.end_date) {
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
      const payload = { ...formData, city_id: selectedCity.id };
      const res = await api.post('/trips', payload);
      setLoading(false);
      onClose();
      navigate(`/itinerary/${res.data.id}`);
    } catch (err) {
      setError(err.response?.data?.errors?.[0]?.msg || 'Failed to create trip');
      setLoading(false);
    }
  };

  const inputClasses = "w-full bg-transparent border-b-2 border-editorial-gray px-0 py-3 focus:outline-none focus:border-editorial-ink transition-colors placeholder-editorial-gray/60 font-semibold text-lg";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-editorial-ink/60 backdrop-blur-sm p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="w-full max-w-2xl bg-editorial-cream border-2 border-editorial-ink shadow-2xl relative overflow-hidden"
      >
        <button onClick={onClose} className="absolute top-6 right-6 text-editorial-ink hover:rotate-90 transition-transform">
          <X className="w-8 h-8" />
        </button>

        <div className="p-10 sm:p-14">
          <div className="mb-10 flex gap-2">
            <div className={`h-1.5 flex-1 transition-colors ${step >= 1 ? 'bg-editorial-ink' : 'bg-editorial-gray/30'}`} />
            <div className={`h-1.5 flex-1 transition-colors ${step >= 2 ? 'bg-editorial-ink' : 'bg-editorial-gray/30'}`} />
          </div>

          <h2 className="text-4xl font-bold tracking-tight mb-2">Plan Your Trip</h2>
          <p className="text-editorial-gray text-lg mb-8">
            {step === 1 ? 'The basics of your upcoming journey.' : 'Where are we heading?'}
          </p>

          {error && (
            <div className="mb-6 p-4 border border-editorial-ink bg-red-50 text-red-800 text-sm font-bold tracking-wide">
              {error}
            </div>
          )}

          <div className="min-h-[300px]">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-6"
                >
                  <div>
                    <label className="block text-xs uppercase tracking-widest font-bold text-editorial-gray mb-1">Trip Name *</label>
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      placeholder="e.g. Summer in Europe"
                      className={inputClasses}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs uppercase tracking-widest font-bold text-editorial-gray mb-1">Start Date *</label>
                      <input
                        type="date"
                        value={formData.start_date}
                        onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                        className={inputClasses}
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest font-bold text-editorial-gray mb-1">End Date *</label>
                      <input
                        type="date"
                        value={formData.end_date}
                        onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                        className={inputClasses}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest font-bold text-editorial-gray mb-1">Budget ($)</label>
                    <input
                      type="number"
                      value={formData.budget_limit}
                      onChange={(e) => setFormData({ ...formData, budget_limit: e.target.value })}
                      placeholder="2000"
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
                  exit={{ opacity: 0, x: 20 }}
                  className="space-y-8"
                >
                  <CitySearch onSelect={setSelectedCity} />

                  {selectedCity && (
                    <div className="p-6 border-2 border-editorial-ink bg-white flex items-start gap-4 shadow-sm">
                      <div className="p-3 bg-editorial-cream border border-editorial-gray">
                        <MapPin className="w-6 h-6 text-editorial-ink" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold tracking-tight">{selectedCity.name}</h4>
                        <p className="text-editorial-gray font-medium">{selectedCity.country}</p>
                        <p className="text-sm font-bold mt-2">Avg. Cost: ${selectedCity.avg_cost_per_day} / day</p>
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="block text-xs uppercase tracking-widest font-bold text-editorial-gray mb-1 mt-4">Brief Description (Optional)</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="What's the vibe?"
                      className="w-full bg-transparent border-2 border-editorial-gray px-4 py-3 focus:outline-none focus:border-editorial-ink transition-colors placeholder-editorial-gray/60 font-medium text-lg mt-2 resize-none"
                      rows="2"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex justify-between mt-10 pt-8 border-t border-editorial-gray/30">
            {step === 2 ? (
              <button onClick={handleBack} className="flex items-center gap-2 font-bold hover:text-editorial-gray transition-colors">
                <ArrowLeft className="w-5 h-5" /> Back
              </button>
            ) : (
              <div /> // Spacer
            )}

            {step === 1 ? (
              <button onClick={handleNext} className="flex items-center gap-2 bg-editorial-ink hover:bg-black text-editorial-cream px-8 py-3 font-bold tracking-tight transition-colors">
                Next <ArrowRight className="w-5 h-5" />
              </button>
            ) : (
              <button onClick={handleSubmit} disabled={loading} className="flex items-center gap-2 bg-editorial-accent hover:bg-sky-500 text-white px-8 py-3 font-bold tracking-tight transition-colors disabled:opacity-50">
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Create Itinerary'}
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default TripWizard;
