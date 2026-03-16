import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar, Clock, Music, Shirt } from "lucide-react";
import djEvent from "@/assets/dj-event.jpg";
import loungeVibe from "@/assets/lounge-vibe.jpg";

const upcomingEvents = [
  { date: "Mar 21", day: "Friday", artist: "DJ Nakul", genre: "Deep House / Techno", time: "10 PM – 2 AM", cover: "₹1,500 (includes 1 drink)" },
  { date: "Mar 22", day: "Saturday", artist: "Priya Sharma", genre: "Lo-fi / Chill Beats", time: "9 PM – 1 AM", cover: "No Cover" },
  { date: "Mar 28", day: "Friday", artist: "The Vinyl Collective", genre: "Funk / Soul / Disco", time: "10 PM – 3 AM", cover: "₹2,000 (includes 2 drinks)" },
  { date: "Mar 29", day: "Saturday", artist: "DJ Zara", genre: "Afro House / World", time: "10 PM – 2 AM", cover: "₹1,500 (includes 1 drink)" },
  { date: "Apr 4", day: "Friday", artist: "Midnight Hour Trio", genre: "Jazz / Lounge", time: "8 PM – 12 AM", cover: "No Cover" },
];

const EventsPage = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <main className="pt-20 min-h-screen bg-background">
      {/* Hero */}
      <section className="relative h-[50vh] overflow-hidden">
        <img src={djEvent} alt="DJ event at Hacha" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-obsidian/70" />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
          <p className="text-accent text-xs tracking-[0.4em] uppercase font-body mb-4">Live & Curated</p>
          <h1 className="font-display text-5xl lg:text-6xl font-bold text-foreground">
            Events & <span className="italic text-gradient-gold">Vibe</span>
          </h1>
        </div>
      </section>

      {/* Upcoming Events */}
      <section ref={ref} className="py-24 max-w-5xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <p className="text-primary text-xs tracking-[0.4em] uppercase font-body mb-4">What's Next</p>
          <h2 className="font-display text-4xl font-bold text-foreground">Upcoming Nights</h2>
        </motion.div>

        <div className="space-y-4">
          {upcomingEvents.map((event, i) => (
            <motion.div
              key={event.artist}
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group flex flex-col md:flex-row md:items-center gap-4 md:gap-8 p-6 bg-surface rounded-sm border border-gold/10 hover:border-gold/30 transition-all duration-500"
            >
              <div className="flex items-center gap-4 md:w-32 flex-shrink-0">
                <div className="text-center">
                  <p className="font-display text-2xl font-bold text-primary">{event.date.split(" ")[1]}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">{event.date.split(" ")[0]}</p>
                </div>
                <div className="w-[1px] h-10 bg-gold/20 hidden md:block" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-xl text-foreground">{event.artist}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <Music size={14} className="text-accent" />
                  <p className="text-sm text-muted-foreground font-body">{event.genre}</p>
                </div>
              </div>
              <div className="flex flex-col md:items-end gap-1 text-sm font-body">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock size={14} />
                  <span>{event.time}</span>
                </div>
                <span className="text-primary text-xs tracking-wider">{event.cover}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Policies */}
      <section className="py-20 bg-surface">
        <div className="max-w-5xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="relative overflow-hidden rounded-sm">
              <img src={loungeVibe} alt="Lounge vibe" className="w-full h-full object-cover absolute inset-0" />
              <div className="absolute inset-0 bg-obsidian/60" />
              <div className="relative z-10 p-10">
                <Shirt className="text-primary mb-4" size={28} />
                <h3 className="font-display text-2xl text-foreground mb-4">Dress Code</h3>
                <p className="text-muted-foreground font-body leading-relaxed">
                  Smart casual to semi-formal. We encourage our guests to dress to impress. 
                  No sportswear, flip-flops, or shorts please.
                </p>
              </div>
            </div>
            <div className="bg-background border border-gold/10 rounded-sm p-10">
              <Calendar className="text-primary mb-4" size={28} />
              <h3 className="font-display text-2xl text-foreground mb-4">Reservations</h3>
              <p className="text-muted-foreground font-body leading-relaxed mb-4">
                Table reservations recommended for Friday and Saturday nights. 
                Walk-ins welcome on weekdays subject to availability.
              </p>
              <p className="text-xs text-primary tracking-[0.2em] uppercase font-body">
                Private events available on request
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default EventsPage;
