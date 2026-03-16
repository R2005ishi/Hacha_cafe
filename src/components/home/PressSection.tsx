import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const pressLogos = [
  "Vogue India",
  "GQ",
  "Condé Nast",
  "Times Food",
  "Zomato Gold",
  "Elle Decor",
];

const PressSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="py-20 bg-background border-y border-gold/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center text-xs tracking-[0.4em] uppercase text-muted-foreground font-body mb-12"
        >
          As Featured In
        </motion.p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {pressLogos.map((name, i) => (
            <motion.span
              key={name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="font-display text-xl md:text-2xl text-muted-foreground/40 hover:text-primary transition-colors duration-500 cursor-default italic"
            >
              {name}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PressSection;
