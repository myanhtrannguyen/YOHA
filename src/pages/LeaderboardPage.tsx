import MobileLayout from "@/components/MobileLayout";
import { motion } from "framer-motion";
import { Trophy, Medal, Crown } from "lucide-react";

const leaderboard = [
  { rank: 1, name: "Nguyễn Văn A", points: 12500, kg: "125 kg", avatar: "🏆" },
  { rank: 2, name: "Trần Thị B", points: 10800, kg: "108 kg", avatar: "🥈" },
  { rank: 3, name: "Lê Văn C", points: 9200, kg: "92 kg", avatar: "🥉" },
  { rank: 4, name: "Phạm Thị D", points: 7600, kg: "76 kg", avatar: "♻" },
  { rank: 5, name: "Hoàng Văn E", points: 6400, kg: "64 kg", avatar: "♻" },
  { rank: 6, name: "Đỗ Thị F", points: 5100, kg: "51 kg", avatar: "♻" },
  { rank: 7, name: "Bạn (You)", points: 850, kg: "12.5 kg", avatar: "🌱" },
];

const LeaderboardPage = () => {
  return (
    <MobileLayout>
      <div className="px-5 pt-6 space-y-6">
        <div className="flex items-center gap-3">
          <Trophy size={24} className="text-eco-amber" />
          <h1 className="text-xl font-bold font-display text-foreground">Leaderboard</h1>
        </div>

        {/* Top 3 Podium */}
        <div className="flex items-end justify-center gap-3 pt-4">
          {[leaderboard[1], leaderboard[0], leaderboard[2]].map((user, i) => {
            const heights = ["h-24", "h-32", "h-20"];
            const icons = [Medal, Crown, Medal];
            const Icon = icons[i];
            return (
              <motion.div
                key={user.rank}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center gap-2"
              >
                <Icon size={20} className={i === 1 ? "text-eco-amber" : "text-muted-foreground"} />
                <span className="text-2xl">{user.avatar}</span>
                <p className="text-xs font-semibold text-foreground text-center w-20 truncate">{user.name}</p>
                <div className={`${heights[i]} w-20 rounded-t-xl ${
                  i === 1 ? "eco-gradient" : "bg-accent"
                } flex items-center justify-center`}>
                  <span className={`text-sm font-bold ${i === 1 ? "text-primary-foreground" : "text-primary"}`}>
                    {user.points.toLocaleString()}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Full List */}
        <div className="space-y-3">
          {leaderboard.slice(3).map((user, i) => (
            <motion.div
              key={user.rank}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.05 }}
              className={`flex items-center gap-4 p-4 rounded-2xl eco-card ${
                user.name.includes("You") ? "bg-accent border-2 border-primary/20" : "bg-card"
              }`}
            >
              <span className="w-8 text-center text-sm font-bold text-muted-foreground">#{user.rank}</span>
              <span className="text-xl">{user.avatar}</span>
              <div className="flex-1 min-w-0">
                <p className={`font-semibold text-sm truncate ${
                  user.name.includes("You") ? "text-primary" : "text-foreground"
                }`}>{user.name}</p>
                <p className="text-xs text-muted-foreground">{user.kg} recycled</p>
              </div>
              <p className="text-sm font-bold text-foreground">{user.points.toLocaleString()} pts</p>
            </motion.div>
          ))}
        </div>
      </div>
    </MobileLayout>
  );
};

export default LeaderboardPage;
