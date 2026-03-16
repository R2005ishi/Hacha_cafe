import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import cocktail1 from "@/assets/cocktail-1.jpg";
import food1 from "@/assets/food-1.jpg";
import loungeVibe from "@/assets/lounge-vibe.jpg";
import gallery2 from "@/assets/gallery-2.jpg";
import gallery3 from "@/assets/gallery-3.jpg";
import food2 from "@/assets/food-2.jpg";

const images = [
  { src: cocktail1, alt: "Signature cocktail", span: "row-span-2" },
  { src: food1, alt: "Asian fusion dish", span: "" },
  { src: loungeVibe, alt: "Lounge atmosphere", span: "" },
  { src: gallery2, alt: "Interior ambiance", span: "" },
  { src: gallery3, alt: "Mixology", span: "row-span-2" },
  { src: food2, alt: "North Indian cuisine", span: "" },
];

const GallerySnapshot = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-primary text-xs tracking-[0.4em] uppercase font-body mb-4">Gallery</p>
          <h2 className="font-display text-4xl lg:text-5xl font-bold text-foreground">
            The <span className="italic text-gradient-gold">Experience</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[250px]">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`overflow-hidden rounded-sm ${img.span} group cursor-pointer`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySnapshot;
