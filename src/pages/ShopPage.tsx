import MobileLayout from "@/components/MobileLayout";
import { motion } from "framer-motion";
import { ShoppingCart, Leaf } from "lucide-react";
import { useNavigate } from "react-router-dom";
import productPlantpot from "@/assets/product-plantpot.jpg";
import productOrganizer from "@/assets/product-organizer.jpg";
import productTable from "@/assets/product-table.jpg";

const products = [
  { id: 1, name: "Eco Plant Pot", price: "45,000₫", material: "Recycled HDPE", impact: "0.5kg plastic saved", image: productPlantpot },
  { id: 2, name: "Desk Organizer", price: "65,000₫", material: "Recycled PP", impact: "0.8kg plastic saved", image: productOrganizer },
  { id: 3, name: "Mini Table", price: "250,000₫", material: "Recycled HDPE", impact: "3.2kg plastic saved", image: productTable },
  { id: 4, name: "Pen Holder", price: "25,000₫", material: "Recycled PET", impact: "0.3kg plastic saved", image: productOrganizer },
  { id: 5, name: "Garden Pot L", price: "85,000₫", material: "Recycled HDPE", impact: "1.2kg plastic saved", image: productPlantpot },
  { id: 6, name: "Side Table", price: "180,000₫", material: "Recycled PP", impact: "2.5kg plastic saved", image: productTable },
];

const ShopPage = () => {
  const navigate = useNavigate();

  return (
    <MobileLayout>
      <div className="px-5 pt-6 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold font-display text-foreground">YOHA Shop</h1>
          <button className="relative p-2 rounded-full bg-card eco-card">
            <ShoppingCart size={22} className="text-foreground" />
            <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
              2
            </span>
          </button>
        </div>

        {/* Banner */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="eco-gradient-warm rounded-2xl p-4 flex items-center gap-3"
        >
          <Leaf size={28} className="text-primary-foreground" />
          <div>
            <p className="text-sm font-bold text-primary-foreground">Products from recycled plastic</p>
            <p className="text-xs text-primary-foreground/80">Every purchase supports the circular economy</p>
          </div>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 gap-3">
          {products.map((product, i) => (
            <motion.button
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => navigate(`/shop/${product.id}`)}
              className="rounded-2xl bg-card eco-card overflow-hidden text-left"
            >
              <div className="aspect-square bg-muted overflow-hidden">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-3 space-y-1">
                <p className="font-semibold text-sm text-foreground">{product.name}</p>
                <p className="text-xs text-muted-foreground">{product.material}</p>
                <p className="text-base font-bold text-primary">{product.price}</p>
                <p className="text-[10px] text-eco-green-light font-medium">♻ {product.impact}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </MobileLayout>
  );
};

export default ShopPage;
