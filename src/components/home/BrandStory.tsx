import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import brandStoryImg from "@/assets/brand-story.jpg";

const BrandStory = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-[3/4] overflow-hidden rounded-sm">
              <img
                src={brandStoryImg}
                alt="Our chef crafting dishes"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-gold/20 rounded-sm" />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <p className="text-primary text-xs tracking-[0.4em] uppercase font-body mb-4">
              Our Story
            </p>
            <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground mb-8 leading-tight">
              A Fusion of
              <br />
              <span className="italic text-gradient-gold">Cultures & Craft</span>
            </h2>
            <div className="space-y-6 text-muted-foreground font-body leading-relaxed">
              <p>
                Born from a passion for culinary exploration, Hacha bridges the vibrant 
                spice trails of North India with the delicate artistry of Asian cuisine. 
                Every dish tells a story of two worlds meeting on one plate.
              </p>
              <p>
                Our lounge transforms after dark into a sensory experience — where 
                handcrafted cocktails flow freely, curated beats fill the air, and the 
                city's most discerning palates find their sanctuary.
              </p>
            </div>
            <div className="mt-10 flex items-center gap-8">
              <div>
                <p className="font-display text-3xl font-bold text-primary">5+</p>
                <p className="text-xs text-muted-foreground tracking-[0.15em] uppercase mt-1">Years of Craft</p>
              </div>
              <div className="w-[1px] h-12 bg-gold/20" />
              <div>
                <p className="font-display text-3xl font-bold text-primary">50+</p>
                <p className="text-xs text-muted-foreground tracking-[0.15em] uppercase mt-1">Signature Dishes</p>
              </div>
              <div className="w-[1px] h-12 bg-gold/20" />
              <div>
                <p className="font-display text-3xl font-bold text-primary">30+</p>
                <p className="text-xs text-muted-foreground tracking-[0.15em] uppercase mt-1">Craft Cocktails</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;
