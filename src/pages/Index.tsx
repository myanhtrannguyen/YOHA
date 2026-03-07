import MobileLayout from "@/components/MobileLayout";
import { motion } from "framer-motion";
import { Recycle, Truck, MapPin, Leaf, TrendingUp, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";
import yohaLogo from "@/assets/yoha-logo.png";

const quickActions = [
  { icon: Recycle, label: "Sell Plastic", color: "eco-gradient", path: "/pickup" },
  { icon: Truck, label: "Request Pickup", color: "eco-gradient-warm", path: "/pickup" },
  { icon: MapPin, label: "Find Buyers", color: "bg-eco-sky", path: "/map" },
];

const impactStats = [
  { icon: Recycle, label: "Plastic Recycled", value: "12.5 kg", trend: "+2.3 kg" },
  { icon: Leaf, label: "CO₂ Saved", value: "8.2 kg", trend: "+1.1 kg" },
  { icon: TrendingUp, label: "Waste Diverted", value: "15.7 kg", trend: "+3.4 kg" },
];

const Index = () => {
  const navigate = useNavigate();

  return (
    <MobileLayout>
      <div className="px-5 pt-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={yohaLogo} alt="YOHA" className="w-10 h-10" />
            <div>
              <p className="text-sm text-muted-foreground">Xin chào 👋</p>
              <h1 className="text-xl font-bold font-display text-foreground">YOHA User</h1>
            </div>
          </div>
          <button className="relative p-2 rounded-full bg-card eco-card">
            <Award size={22} className="text-eco-amber" />
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-destructive text-destructive-foreground text-[10px] font-bold flex items-center justify-center">
              3
            </span>
          </button>
        </div>

        {/* Wallet + Reward Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="eco-gradient rounded-2xl p-5 text-primary-foreground relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/10 -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-20 h-20 rounded-full bg-white/5 translate-y-1/2 -translate-x-1/2" />
          <div className="relative z-10">
            <p className="text-sm opacity-80">Wallet Balance</p>
            <p className="text-3xl font-bold font-display mt-1">₫ 125,000</p>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center gap-1.5">
                <Award size={16} />
                <span className="text-sm font-medium">850 points</span>
              </div>
              <div className="px-2 py-0.5 rounded-full bg-white/20 text-xs font-medium">
                Level 3 ♻
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-base font-bold font-display text-foreground mb-3">Quick Actions</h2>
          <div className="grid grid-cols-3 gap-3">
            {quickActions.map((action, i) => (
              <motion.button
                key={action.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                onClick={() => navigate(action.path)}
                className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-card eco-card"
              >
                <div className={`w-12 h-12 rounded-xl ${action.color} flex items-center justify-center`}>
                  <action.icon size={22} className="text-primary-foreground" />
                </div>
                <span className="text-xs font-semibold text-foreground">{action.label}</span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Impact Stats */}
        <div>
          <h2 className="text-base font-bold font-display text-foreground mb-3">Your Impact</h2>
          <div className="space-y-3">
            {impactStats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.05 }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-card eco-card"
              >
                <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
                  <stat.icon size={20} className="text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                  <p className="text-lg font-bold font-display text-foreground">{stat.value}</p>
                </div>
                <span className="text-xs font-semibold text-primary bg-accent px-2 py-1 rounded-full">
                  {stat.trend}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </MobileLayout>
  );
};

export default Index;
