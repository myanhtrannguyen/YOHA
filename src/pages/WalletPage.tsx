import MobileLayout from "@/components/MobileLayout";
import { motion } from "framer-motion";
import { ArrowDownLeft, ArrowUpRight, Wallet } from "lucide-react";

const transactions = [
  { id: 1, type: "in", label: "Sold PET 2.5kg", amount: "+20,000₫", date: "Hôm nay", from: "Collector Minh" },
  { id: 2, type: "out", label: "Bought Plant Pot", amount: "-45,000₫", date: "Hôm qua", from: "YOHA Shop" },
  { id: 3, type: "in", label: "Sold HDPE 1.8kg", amount: "+15,300₫", date: "2 ngày trước", from: "Scrap Yard Q7" },
  { id: 4, type: "in", label: "Reward Bonus", amount: "+5,000₫", date: "3 ngày trước", from: "YOHA System" },
  { id: 5, type: "in", label: "Sold PP 3.0kg", amount: "+24,000₫", date: "5 ngày trước", from: "Collector Hoa" },
];

const WalletPage = () => {
  return (
    <MobileLayout>
      <div className="px-5 pt-6 space-y-6">
        <h1 className="text-xl font-bold font-display text-foreground">Wallet</h1>

        {/* Balance Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="eco-gradient rounded-2xl p-6 text-primary-foreground relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/10 -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Wallet size={20} />
              <span className="text-sm opacity-80">Available Balance</span>
            </div>
            <p className="text-4xl font-bold font-display">₫ 125,000</p>
            <div className="flex gap-3 mt-5">
              <button className="flex-1 py-2.5 rounded-xl bg-white/20 text-sm font-semibold hover:bg-white/30 transition-colors">
                Withdraw
              </button>
              <button className="flex-1 py-2.5 rounded-xl bg-white/20 text-sm font-semibold hover:bg-white/30 transition-colors">
                Top Up
              </button>
            </div>
          </div>
        </motion.div>

        {/* Transaction History */}
        <div>
          <h2 className="text-base font-bold font-display text-foreground mb-3">Transaction History</h2>
          <div className="space-y-3">
            {transactions.map((tx, i) => (
              <motion.div
                key={tx.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-4 p-4 rounded-2xl bg-card eco-card"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  tx.type === "in" ? "bg-accent" : "bg-destructive/10"
                }`}>
                  {tx.type === "in" ? (
                    <ArrowDownLeft size={20} className="text-primary" />
                  ) : (
                    <ArrowUpRight size={20} className="text-destructive" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm text-foreground">{tx.label}</p>
                  <p className="text-xs text-muted-foreground">{tx.from} • {tx.date}</p>
                </div>
                <p className={`text-sm font-bold ${
                  tx.type === "in" ? "text-primary" : "text-destructive"
                }`}>
                  {tx.amount}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </MobileLayout>
  );
};

export default WalletPage;
