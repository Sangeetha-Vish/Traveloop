import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Globe,
  CalendarDays,
  MapPin,
  Copy,
  Share2,
  X,
  ImagePlus
} from "lucide-react";

const SharedItinerary = () => {
  const STORAGE_KEY = "trip_europe_places";

  const initialPlaces = [
    {
      id: 1,
      name: "Paris",
      cover:
        "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1600&q=80",
      caption: "Golden evenings in Paris ✨",
      media: []
    },
    {
      id: 2,
      name: "Rome",
      cover:
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=2000&q=80",
      caption: "Ancient beauty everywhere 🏛️",
      media: []
    },
    {
      id: 3,
      name: "Bali",
      cover:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
      caption: "Peaceful island vibes 🌴",
      media: []
    }
  ];

  const getInitialPlaces = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialPlaces;
  };

  const [places, setPlaces] = useState(getInitialPlaces);
  const [selectedPlace, setSelectedPlace] = useState(null);

  // 🔥 Ensure data loads on refresh / shared link open
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setPlaces(JSON.parse(saved));
    }
  }, []);

  // 🔥 Save anytime places update
  const saveToStorage = (data) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  const handleMediaUpload = (placeId, file) => {
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result;
      
      setPlaces(prev => {
        const updated = prev.map(p =>
          p.id === placeId
            ? {
                ...p,
                media: [
                  ...p.media,
                  {
                    type: file.type.startsWith("video") ? "video" : "image",
                    url: base64String
                  }
                ]
              }
            : p
        );

        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        return updated;
      });
    };
    reader.readAsDataURL(file);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    alert("Link copied!");
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: "European Escape",
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white">

      {/* HERO */}
      <div className="relative h-[55vh] flex items-end p-10 overflow-hidden">

        <img
          src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=2000&q=80"
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="relative z-10">
          <p className="text-xs tracking-[0.3em] uppercase text-gray-300">
            Shared Travel Board
          </p>

          <h1 className="text-5xl font-bold mt-2">
            European Escape
          </h1>

          <div className="flex gap-6 mt-3 text-sm text-gray-300">
            <span className="flex items-center gap-2">
              <CalendarDays className="w-4 h-4" />
              7 Days
            </span>

            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Paris • Rome • Bali
            </span>
          </div>
        </div>

      </div>

      {/* SHARE BAR */}
      <div className="sticky top-0 bg-black/90 backdrop-blur border-b border-gray-800 p-4 flex justify-between">
        <div className="flex items-center gap-2 text-sm">
          <Globe className="w-4 h-4" />
          Read-Only Shared Trip
        </div>

        <div className="flex gap-3">
          <button onClick={handleCopy} className="px-3 py-1 border">
            Copy
          </button>
          <button onClick={handleShare} className="px-3 py-1 bg-white text-black">
            Share
          </button>
        </div>
      </div>

      {/* PLACE CARDS */}
      <div className="max-w-5xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-6">

        {places.map(place => (
          <motion.div
            key={place.id}
            whileHover={{ scale: 1.03 }}
            className="cursor-pointer border border-gray-800 rounded-2xl overflow-hidden"
            onClick={() => setSelectedPlace(place)}
          >
            <img
              src={place.cover}
              className="h-48 w-full object-cover"
            />

            <div className="p-4">
              <h3 className="text-xl font-bold">{place.name}</h3>
              <p className="text-sm text-gray-400 mt-1">
                {place.caption}
              </p>

              <p className="text-xs text-gray-500 mt-3">
                {place.media.length} media items
              </p>
            </div>
          </motion.div>
        ))}

      </div>

      {/* MODAL */}
      {selectedPlace && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center p-6">

          <div className="bg-black border border-gray-800 w-full max-w-4xl rounded-2xl overflow-hidden">

            {/* HEADER */}
            <div className="flex justify-between items-center p-4 border-b border-gray-800">
              <h2 className="text-xl font-bold">{selectedPlace.name}</h2>

              <button onClick={() => setSelectedPlace(null)}>
                <X />
              </button>
            </div>

            {/* UPLOAD */}
            <div className="p-4 border-b border-gray-800">
              <label className="flex items-center gap-2 cursor-pointer text-sm">
                <ImagePlus className="w-4 h-4" />
                Add Photo / Video
                <input
                  type="file"
                  accept="image/*,video/*"
                  hidden
                  onChange={(e) =>
                    handleMediaUpload(selectedPlace.id, e.target.files[0])
                  }
                />
              </label>
            </div>

            {/* MEDIA */}
            <div className="p-4 grid grid-cols-2 gap-4 max-h-[60vh] overflow-y-auto">

              {selectedPlace.media.map((m, i) =>
                m.type === "image" ? (
                  <img
                    key={i}
                    src={m.url}
                    className="rounded-xl h-40 w-full object-cover"
                  />
                ) : (
                  <video
                    key={i}
                    src={m.url}
                    controls
                    className="rounded-xl h-40 w-full"
                  />
                )
              )}

              {selectedPlace.media.length === 0 && (
                <p className="text-gray-500 text-sm">
                  No media yet
                </p>
              )}

            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default SharedItinerary;