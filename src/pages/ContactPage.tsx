import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Instagram, MessageCircle } from "lucide-react";
import { toast } from "sonner";

const ContactPage = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    date: "",
    time: "",
    guests: "2",
    requests: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Reservation request received! We'll confirm shortly.");
    setForm({ name: "", email: "", date: "", time: "", guests: "2", requests: "" });
  };

  const inputClass =
    "w-full bg-surface border border-gold/10 rounded-sm px-4 py-3 text-foreground font-body text-sm placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors duration-300";

  return (
    <main className="pt-20 min-h-screen bg-background">
      {/* Header */}
      <section className="py-20 text-center px-6">
        <p className="text-primary text-xs tracking-[0.4em] uppercase font-body mb-4">Get in Touch</p>
        <h1 className="font-display text-5xl lg:text-6xl font-bold text-foreground mb-4">
          Contact & <span className="italic text-gradient-gold">Reservations</span>
        </h1>
        <p className="text-muted-foreground font-body max-w-md mx-auto">
          Reserve your table or reach out for private events and special occasions.
        </p>
      </section>

      <div className="max-w-6xl mx-auto px-6 lg:px-12 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Booking Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-display text-2xl text-foreground mb-8">Reserve a Table</h2>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <input
                  type="text"
                  placeholder="Your Name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className={inputClass}
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <input
                  type="date"
                  required
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className={inputClass}
                />
                <select
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                  required
                  className={inputClass}
                >
                  <option value="">Select Time</option>
                  {["5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM", "9:00 PM", "10:00 PM", "11:00 PM"].map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
                <select
                  value={form.guests}
                  onChange={(e) => setForm({ ...form, guests: e.target.value })}
                  className={inputClass}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, "9+"].map((n) => (
                    <option key={n} value={String(n)}>{n} {n === 1 ? "Guest" : "Guests"}</option>
                  ))}
                </select>
              </div>
              <textarea
                placeholder="Special Requests (optional)"
                rows={4}
                value={form.requests}
                onChange={(e) => setForm({ ...form, requests: e.target.value })}
                className={inputClass + " resize-none"}
              />
              <button
                type="submit"
                className="w-full py-4 bg-primary text-primary-foreground text-sm tracking-[0.25em] uppercase font-medium rounded-sm hover:bg-gold-glow transition-all duration-500 shadow-gold"
              >
                Request Reservation
              </button>
            </form>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-10"
          >
            {/* Hours */}
            <div>
              <h3 className="font-display text-xl text-foreground mb-6 flex items-center gap-3">
                <Clock size={20} className="text-primary" />
                Opening Hours
              </h3>
              <div className="space-y-3 font-body text-sm">
                {[
                  { day: "Monday – Thursday", hours: "5:00 PM – 1:00 AM" },
                  { day: "Friday – Saturday", hours: "5:00 PM – 2:00 AM", highlight: true },
                  { day: "Sunday", hours: "5:00 PM – 12:00 AM" },
                ].map((item) => (
                  <div key={item.day} className="flex justify-between py-2 border-b border-gold/5">
                    <span className={item.highlight ? "text-foreground" : "text-muted-foreground"}>{item.day}</span>
                    <span className={item.highlight ? "text-primary font-medium" : "text-muted-foreground"}>{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-display text-xl text-foreground mb-6">Reach Us</h3>
              <div className="space-y-4">
                {[
                  { icon: MapPin, text: "123 Night Market Lane, Downtown District", href: "#" },
                  { icon: Phone, text: "+91 98765 43210", href: "tel:+919876543210" },
                  { icon: MessageCircle, text: "WhatsApp Us", href: "https://wa.me/919876543210" },
                  { icon: Mail, text: "hello@hacha.com", href: "mailto:hello@hacha.com" },
                  { icon: Instagram, text: "@hacha.lounge", href: "https://instagram.com" },
                ].map((item) => (
                  <a
                    key={item.text}
                    href={item.href}
                    className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors duration-300 font-body text-sm group"
                  >
                    <item.icon size={18} className="text-primary/60 group-hover:text-primary transition-colors" />
                    {item.text}
                  </a>
                ))}
              </div>
            </div>

            {/* Map placeholder */}
            <div className="aspect-video bg-surface rounded-sm border border-gold/10 flex items-center justify-center">
              <p className="text-muted-foreground text-sm font-body">Google Maps Embed</p>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
};

export default ContactPage;
