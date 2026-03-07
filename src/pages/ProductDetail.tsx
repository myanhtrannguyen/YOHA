import MobileLayout from "@/components/MobileLayout";
import { motion } from "framer-motion";
import { ArrowLeft, ShoppingCart, Leaf, Recycle, Award } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import productPlantpot from "@/assets/product-plantpot.jpg";
import productOrganizer from "@/assets/product-organizer.jpg";
import productTable from "@/assets/product-table.jpg";

const productsData: Record<string, { name: string; price: string; material: string; impact: string; image: string; description: string }> = {
  "1": { name: "Eco Plant Pot", price: "45,000₫", material: "Recycled HDPE", impact: "0.5kg plastic saved", image: productPlantpot, description: "Beautiful plant pot made from 100% recycled HDPE plastic. Durable, water-resistant, and eco-friendly." },
  "2": { name: "Desk Organizer", price: "65,000₫", material: "Recycled PP", impact: "0.8kg plastic saved", image: productOrganizer, description: "Keep your workspace tidy with this organizer made entirely from recycled PP plastic." },
  "3": { name: "Mini Table", price: "250,000₫", material: "Recycled HDPE", impact: "3.2kg plastic saved", image: productTable, description: "A modern mini table crafted from recycled HDPE. Strong enough for daily use." },
  "4": { name: "Pen Holder", price: "25,000₫", material: "Recycled PET", impact: "0.3kg plastic saved", image: productOrganizer, description: "Compact pen holder from recycled PET bottles." },
  "5": { name: "Garden Pot L", price: "85,000₫", material: "Recycled HDPE", impact: "1.2kg plastic saved", image: productPlantpot, description: "Large garden pot perfect for outdoor plants. Made from recycled HDPE." },
  "6": { name: "Side Table", price: "180,000₫", material: "Recycled PP", impact: "2.5kg plastic saved", image: productTable, description: "Elegant side table made from recycled PP material." },
};

const ProductDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const product = productsData[id || "1"];

  if (!product) return null;

  return (
    <MobileLayout>
      <div className="space-y-0">
        {/* Image */}
        <div className="relative">
          <img src={product.image} alt={product.name} className="w-full aspect-square object-cover" />
          <button onClick={() => navigate(-1)} className="absolute top-4 left-4 p-2 rounded-full glass-card">
            <ArrowLeft size={20} className="text-foreground" />
          </button>
        </div>

        <div className="px-5 py-5 space-y-4">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-2xl font-bold font-display text-foreground">{product.name}</h1>
            <p className="text-2xl font-bold text-primary mt-1">{product.price}</p>
          </motion.div>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="text-sm text-muted-foreground leading-relaxed">
            {product.description}
          </motion.p>

          {/* Impact */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="grid grid-cols-3 gap-3">
            <div className="p-3 rounded-2xl bg-accent text-center">
              <Recycle size={20} className="text-primary mx-auto mb-1" />
              <p className="text-xs font-bold text-foreground">{product.material}</p>
            </div>
            <div className="p-3 rounded-2xl bg-accent text-center">
              <Leaf size={20} className="text-primary mx-auto mb-1" />
              <p className="text-xs font-bold text-foreground">{product.impact}</p>
            </div>
            <div className="p-3 rounded-2xl bg-accent text-center">
              <Award size={20} className="text-eco-amber mx-auto mb-1" />
              <p className="text-xs font-bold text-foreground">+50 pts</p>
            </div>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            onClick={() => toast.success("Added to cart!")}
            className="w-full py-4 rounded-2xl eco-gradient text-primary-foreground font-bold text-base flex items-center justify-center gap-2 active:scale-[0.98] transition-transform"
          >
            <ShoppingCart size={20} />
            Add to Cart
          </motion.button>
        </div>
      </div>
    </MobileLayout>
  );
};

export default ProductDetail;
