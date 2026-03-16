import { Link } from "react-router-dom";
import { Instagram, Phone, Mail, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-obsidian border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="font-display text-3xl font-bold text-gradient-gold mb-4">HACHA</h3>
            <p className="text-muted-foreground font-body max-w-md leading-relaxed">
              Where Asian fusion meets North Indian soul. A late-night lounge experience 
              crafted for those who seek the extraordinary.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300">
                <Phone size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-all duration-300">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display text-sm tracking-[0.2em] uppercase text-foreground mb-6">Explore</h4>
            <div className="flex flex-col gap-3">
              {[
                { label: "Menu", path: "/menu" },
                { label: "Events", path: "/events" },
                { label: "Reservations", path: "/contact" },
              ].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-muted-foreground hover:text-primary transition-colors duration-300 text-sm font-body"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-sm tracking-[0.2em] uppercase text-foreground mb-6">Visit Us</h4>
            <div className="flex flex-col gap-4 text-sm text-muted-foreground font-body">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-primary mt-0.5 flex-shrink-0" />
                <span>123 Night Market Lane,<br />Downtown District</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-primary flex-shrink-0" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-primary flex-shrink-0" />
                <span>hello@hacha.com</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gold/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground font-body">
            © 2026 Hacha Cafe & Lounge. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground font-body tracking-[0.15em] uppercase">
            Open Daily · 5 PM – 2 AM
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
