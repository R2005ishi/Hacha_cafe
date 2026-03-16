import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import cocktail1 from "@/assets/cocktail-1.jpg";
import food1 from "@/assets/food-1.jpg";
import food2 from "@/assets/food-2.jpg";

const categories = ["Asian Fusion", "North Indian", "Beverages"] as const;
type Category = typeof categories[number];

interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
  tag?: string;
}

const menuData: Record<Category, MenuItem[]> = {
  "Asian Fusion": [
    { name: "Miso Glazed Black Cod", description: "72-hour marinated cod, yuzu beurre blanc, crispy shallots", price: "₹1,450", image: food1, tag: "Chef's Pick" },
    { name: "Thai Basil Lamb Chops", description: "Chargrilled lamb, lemongrass reduction, pickled daikon", price: "₹1,650", image: food1 },
    { name: "Truffle Edamame Dumplings", description: "Black truffle, silken tofu, chili oil drizzle", price: "₹850", image: food1 },
    { name: "Korean BBQ Short Ribs", description: "Gochujang glaze, sesame, scallion pancake", price: "₹1,350", image: food1 },
    { name: "Sashimi Platter", description: "Salmon, tuna, hamachi with wasabi and pickled ginger", price: "₹1,800", image: food1, tag: "Signature" },
    { name: "Crispy Tempura Prawns", description: "Matcha salt, sriracha aioli, microgreens", price: "₹950", image: food1 },
  ],
  "North Indian": [
    { name: "Galouti Kebab", description: "Melt-in-mouth lamb patties, saffron jus, warqi paratha", price: "₹950", image: food2, tag: "Signature" },
    { name: "Butter Chicken Royale", description: "Slow-cooked in tandoor, cashew-tomato makhani", price: "₹850", image: food2 },
    { name: "Raan-e-Hacha", description: "24-hour marinated leg of lamb, biryani rice", price: "₹2,200", image: food2, tag: "For Two" },
    { name: "Paneer Tikka Luxe", description: "Charcoal-grilled cottage cheese, mint chutney trio", price: "₹650", image: food2 },
    { name: "Dal Makhani", description: "48-hour simmered black lentils, cream, butter", price: "₹550", image: food2 },
    { name: "Tandoori Jhinga", description: "Tiger prawns, ajwain, hung curd marinade", price: "₹1,450", image: food2 },
  ],
  "Beverages": [
    { name: "Hacha Old Fashioned", description: "Smoked bourbon, demerara, aromatic bitters, orange peel", price: "₹750", image: cocktail1, tag: "House Special" },
    { name: "Lychee Rose Martini", description: "Vodka, lychee liqueur, rose water, edible petals", price: "₹650", image: cocktail1 },
    { name: "Spiced Negroni", description: "Gin, Campari, cardamom-infused vermouth", price: "₹700", image: cocktail1, tag: "Signature" },
    { name: "Mango Lassi Sour", description: "Rum, alphonso mango, yoghurt, lime", price: "₹600", image: cocktail1 },
    { name: "Midnight Espresso", description: "Vodka, coffee liqueur, fresh espresso, vanilla", price: "₹650", image: cocktail1 },
    { name: "Zero-proof Zen Garden", description: "Cucumber, elderflower, tonic, shiso leaf", price: "₹350", image: cocktail1 },
  ],
};

const MenuPage = () => {
  const [active, setActive] = useState<Category>("Asian Fusion");

  return (
    <main className="pt-20 min-h-screen bg-background">
      {/* Header */}
      <section className="py-20 text-center px-6">
        <p className="text-primary text-xs tracking-[0.4em] uppercase font-body mb-4">Curated</p>
        <h1 className="font-display text-5xl lg:text-6xl font-bold text-foreground mb-4">
          Our <span className="italic text-gradient-gold">Menu</span>
        </h1>
        <p className="text-muted-foreground font-body max-w-md mx-auto">
          A curated selection of dishes and cocktails that defy convention.
        </p>
      </section>

      {/* Tabs */}
      <div className="flex justify-center gap-2 px-6 mb-16">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-6 py-3 text-xs tracking-[0.2em] uppercase font-body rounded-sm transition-all duration-300 ${
              active === cat
                ? "bg-primary text-primary-foreground"
                : "bg-surface text-muted-foreground hover:text-foreground border border-gold/10"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <div className="max-w-6xl mx-auto px-6 lg:px-12 pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {menuData[active].map((item, i) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="group flex gap-5 p-5 bg-surface rounded-sm border border-gold/10 hover:border-gold/30 transition-all duration-500"
              >
                <div className="w-20 h-20 flex-shrink-0 rounded-sm overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg text-foreground">{item.name}</h3>
                      {item.tag && (
                        <span className="inline-block mt-1 text-[10px] tracking-[0.2em] uppercase text-accent bg-accent/10 px-2 py-0.5 rounded-sm">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <span className="text-primary font-display text-lg whitespace-nowrap">{item.price}</span>
                  </div>
                  <p className="text-sm text-muted-foreground font-body mt-2 leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
};

export default MenuPage;
