import MobileLayout from "@/components/MobileLayout";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin, Scale, Package, Send } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { toast } from "sonner";

const materialTypes = [
  { id: "PET", label: "PET", price: "8,000₫/kg", color: "bg-eco-sky" },
  { id: "PP", label: "PP", price: "7,500₫/kg", color: "bg-eco-amber" },
  { id: "HDPE", label: "HDPE", price: "9,000₫/kg", color: "bg-primary" },
];

const PickupRequest = () => {
  const navigate = useNavigate();
  const [selectedMaterial, setSelectedMaterial] = useState("PET");
  const [weight, setWeight] = useState("");

  const handleSubmit = () => {
    if (!weight) {
      toast.error("Please enter estimated weight");
      return;
    }
    toast.success("Pickup request submitted! A collector will contact you soon.");
    setTimeout(() => navigate("/"), 1500);
  };

  return (
    <MobileLayout>
      <div className="px-5 pt-6 space-y-6">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="p-2 rounded-full bg-card eco-card">
            <ArrowLeft size={20} className="text-foreground" />
          </button>
          <h1 className="text-xl font-bold font-display text-foreground">Request Pickup</h1>
        </div>

        {/* Material Type */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
          <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Package size={18} className="text-primary" />
            Material Type
          </label>
          <div className="grid grid-cols-3 gap-3">
            {materialTypes.map((mat) => (
              <button
                key={mat.id}
                onClick={() => setSelectedMaterial(mat.id)}
                className={`p-4 rounded-2xl text-center transition-all ${
                  selectedMaterial === mat.id
                    ? "eco-gradient text-primary-foreground ring-2 ring-primary/30"
                    : "bg-card eco-card text-foreground"
                }`}
              >
                <p className="font-bold text-base font-display">{mat.label}</p>
                <p className={`text-xs mt-1 ${selectedMaterial === mat.id ? "opacity-80" : "text-muted-foreground"}`}>
                  {mat.price}
                </p>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Weight */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="space-y-3">
          <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Scale size={18} className="text-primary" />
            Estimated Weight (kg)
          </label>
          <input
            type="number"
            placeholder="e.g. 2.5"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full p-4 rounded-2xl bg-card border border-border text-foreground placeholder:text-muted-foreground text-lg font-semibold focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all"
          />
        </motion.div>

        {/* Location */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="space-y-3">
          <label className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <MapPin size={18} className="text-primary" />
            Pickup Location
          </label>
          <div className="p-4 rounded-2xl bg-card border border-border flex items-center gap-3">
            <MapPin size={20} className="text-eco-amber" />
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground">123 Nguyễn Huệ, Q.1, TP.HCM</p>
              <p className="text-xs text-muted-foreground">Auto-detected • Tap to change</p>
            </div>
          </div>
        </motion.div>

        {/* Estimate */}
        {weight && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 rounded-2xl bg-accent space-y-2">
            <p className="text-sm text-muted-foreground">Estimated earnings</p>
            <p className="text-2xl font-bold font-display text-primary">
              ₫ {(parseFloat(weight) * 8000).toLocaleString() || "0"}
            </p>
          </motion.div>
        )}

        {/* Submit */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          onClick={handleSubmit}
          className="w-full py-4 rounded-2xl eco-gradient text-primary-foreground font-bold text-base flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
        >
          <Send size={20} />
          Submit Request
        </motion.button>
      </div>
    </MobileLayout>
  );
};

export default PickupRequest;
