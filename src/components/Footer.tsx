import { MapPin, Phone, Clock } from 'lucide-react';

const Footer = () => (
  <footer className="bg-primary text-primary-foreground">
    <div className="container mx-auto section-padding">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="text-2xl font-display font-bold mb-4">Indeego</h3>
          <p className="text-primary-foreground/70 font-body text-sm leading-relaxed">
            Restaurant & Lounge, Ife — Where comfort meets cuisine.
          </p>
        </div>
        <div className="space-y-3">
          <div className="flex items-start gap-3 text-sm">
            <MapPin size={18} className="mt-0.5 shrink-0 text-accent" />
            <span className="text-primary-foreground/80">Falaju Streets, Ife 220282, Osun<br />Ife Central Local Government Secretariat</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Phone size={18} className="shrink-0 text-accent" />
            <span className="text-primary-foreground/80">09021045671</span>
          </div>
        </div>
        <div className="flex items-start gap-3 text-sm">
          <Clock size={18} className="mt-0.5 shrink-0 text-accent" />
          <div className="text-primary-foreground/80">
            <p>Mon – Sat: 7:00 AM – 10:00 PM</p>
            <p>Sunday: 1:00 PM – 10:00 PM</p>
          </div>
        </div>
      </div>
      <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center text-xs text-primary-foreground/50">
        © {new Date().getFullYear()} Indeego Restaurant & Lounge. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
