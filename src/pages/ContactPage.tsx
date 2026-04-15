import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react';
import AnimatedSection from '@/components/AnimatedSection';

const ContactPage = () => (
  <div className="pt-20">
    <section className="bg-primary text-primary-foreground section-padding text-center">
      <AnimatedSection>
        <p className="text-accent text-sm uppercase tracking-[0.2em] mb-2">Get In Touch</p>
        <h1 className="font-display text-4xl md:text-5xl font-bold">Contact & Location</h1>
      </AnimatedSection>
    </section>

    <section className="section-padding">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <AnimatedSection delay={0}>
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-secondary"><MapPin className="text-accent" size={24} /></div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-1">Our Location</h3>
                <p className="text-muted-foreground text-sm">Falaju Streets, Ife 220282, Osun</p>
                <p className="text-muted-foreground text-sm">Ife Central Local Government Secretariat</p>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-secondary"><Phone className="text-accent" size={24} /></div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-1">Phone</h3>
                <a href="tel:09021045671" className="text-accent hover:underline text-sm">09021045671</a>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-secondary"><Clock className="text-accent" size={24} /></div>
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-1">Opening Hours</h3>
                <p className="text-muted-foreground text-sm">Monday – Saturday: 7:00 AM – 10:00 PM</p>
                <p className="text-muted-foreground text-sm">Sunday: 1:00 PM – 10:00 PM</p>
              </div>
            </div>
          </AnimatedSection>
        </div>

        <AnimatedSection direction="right">
          <div className="rounded-lg overflow-hidden shadow-lg h-80 md:h-full min-h-[300px]">
            <iframe
              title="Indeego Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3956.0!2d4.56!3d7.48!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMjgnNDguMCJOIDTCsDMzJzM2LjAiRQ!5e0!3m2!1sen!2sng!4v1"
              width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </AnimatedSection>
      </div>
    </section>
  </div>
);

export default ContactPage;
