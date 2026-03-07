import MobileLayout from "@/components/MobileLayout";
import { motion } from "framer-motion";
import { MapPin, Recycle, Building2, Warehouse, Navigation } from "lucide-react";

const locations = [
  { id: 1, name: "Collector Minh", type: "collector", distance: "0.5 km", price: "8,000₫/kg", icon: Recycle },
  { id: 2, name: "Thu Mua Nhựa Q7", type: "scrapyard", distance: "1.2 km", price: "9,500₫/kg", icon: Building2 },
  { id: 3, name: "YOHA Hub Tân Bình", type: "hub", distance: "2.8 km", price: "11,000₫/kg", icon: Warehouse },
  { id: 4, name: "Collector Hoa", type: "collector", distance: "0.8 km", price: "7,500₫/kg", icon: Recycle },
  { id: 5, name: "Scrap Yard Bình Thạnh", type: "scrapyard", distance: "1.5 km", price: "10,000₫/kg", icon: Building2 },
];

const typeColors: Record<string, string> = {
  collector: "bg-primary",
  scrapyard: "bg-eco-amber",
  hub: "bg-eco-sky",
};

const typeLabels: Record<string, string> = {
  collector: "Collector",
  scrapyard: "Scrap Yard",
  hub: "YOHA Hub",
};

const RecyclingMap = () => {
  return (
    <MobileLayout>
      <div className="px-5 pt-6 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold font-display text-foreground">Recycling Map</h1>
          <button className="p-2 rounded-full bg-card eco-card">
            <Navigation size={20} className="text-primary" />
          </button>
        </div>

        {/* Map Placeholder */}
        <div className="w-full h-48 rounded-2xl bg-accent relative overflow-hidden eco-card">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-2">
              <MapPin size={40} className="text-primary mx-auto animate-float" />
              <p className="text-sm font-medium text-muted-foreground">Map loading...</p>
              <p className="text-xs text-muted-foreground">Integrate Google Maps API</p>
            </div>
          </div>
          {/* Fake map dots */}
          <div className="absolute top-8 left-12 w-3 h-3 rounded-full bg-primary animate-pulse" />
          <div className="absolute top-16 right-20 w-3 h-3 rounded-full bg-eco-amber animate-pulse" />
          <div className="absolute bottom-12 left-1/3 w-4 h-4 rounded-full bg-eco-sky animate-pulse" />
          <div className="absolute top-24 left-2/3 w-3 h-3 rounded-full bg-primary animate-pulse" />
        </div>

        {/* Filter Tags */}
        <div className="flex gap-2">
          {Object.entries(typeLabels).map(([key, label]) => (
            <button
              key={key}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold text-primary-foreground ${typeColors[key]}`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Location List */}
        <div className="space-y-3">
          {locations.map((loc, i) => (
            <motion.div
              key={loc.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-4 p-4 rounded-2xl bg-card eco-card"
            >
              <div className={`w-10 h-10 rounded-xl ${typeColors[loc.type]} flex items-center justify-center`}>
                <loc.icon size={20} className="text-primary-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm text-foreground truncate">{loc.name}</p>
                <p className="text-xs text-muted-foreground">{typeLabels[loc.type]} • {loc.distance}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-primary">{loc.price}</p>
                <p className="text-[10px] text-muted-foreground">PET</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </MobileLayout>
  );
};

export default RecyclingMap;
