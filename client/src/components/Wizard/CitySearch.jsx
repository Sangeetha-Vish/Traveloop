import { useState, useEffect } from 'react';
import api from '../../utils/api';
import { Search, MapPin } from 'lucide-react';

const CitySearch = ({ onSelect }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await api.get(`/cities/search?q=${query}`);
        setResults(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <div className="relative w-full">
      <div className="relative">
        <Search className="absolute left-4 top-3.5 w-5 h-5 text-editorial-gray" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a city..."
          className="w-full bg-editorial-cream border-2 border-editorial-gray rounded-none pl-12 pr-4 py-3 focus:outline-none focus:border-editorial-ink transition-colors placeholder-editorial-gray/60 font-medium"
        />
      </div>

      {(results.length > 0 || loading) && (
        <div className="absolute w-full mt-1 bg-editorial-cream border-2 border-editorial-ink shadow-lg z-50">
          {loading ? (
            <div className="p-4 text-editorial-gray text-sm font-semibold">Searching...</div>
          ) : (
            <ul className="max-h-60 overflow-y-auto">
              {results.map((city) => (
                <li
                  key={city.id}
                  onClick={() => {
                    setQuery(city.name);
                    setResults([]);
                    onSelect(city);
                  }}
                  className="px-4 py-3 hover:bg-black hover:text-editorial-cream cursor-pointer flex items-center gap-3 transition-colors border-b border-editorial-gray/20 last:border-0"
                >
                  <MapPin className="w-5 h-5 opacity-70" />
                  <div>
                    <p className="font-bold tracking-tight">{city.name}</p>
                    <p className="text-xs font-medium opacity-80">{city.country} • ~${city.avg_cost_per_day}/day</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default CitySearch;
