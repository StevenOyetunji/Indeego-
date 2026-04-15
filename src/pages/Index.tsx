import { Link } from 'react-router-dom';
import { Star, ArrowRight, Utensils } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AnimatedSection from '@/components/AnimatedSection';
import heroImg from '@/assets/hero-lounge.jpg';
import penneImg from '@/assets/chicken-chilli-penne.jpg';
import beefImg from '@/assets/grilled-beef.jpg';
import riceImg from '@/assets/native-rice.jpg';
import coladaImg from '@/assets/virgin-colada.jpg';

const menuPreview = [
  { name: 'Chicken Chilli Penne', img: penneImg },
  { name: 'Grilled Beef', img: beefImg },
  { name: 'Native Rice & Protein', img: riceImg },
  { name: 'Virgin Colada', img: coladaImg },
];

const Index = () => (
  <div>
    {/* Hero */}
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <img src={heroImg} alt="Indeego Lounge interior" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
      <div className="absolute inset-0 bg-navy-dark/70" />
      <div className="relative z-10 text-center px-4 max-w-3xl">
        <AnimatedSection>
          <p className="text-accent font-body text-sm uppercase tracking-[0.3em] mb-4">Restaurant & Lounge, Ife</p>
        </AnimatedSection>
        <AnimatedSection delay={0.2}>
          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold text-primary-foreground leading-tight mb-6">
            Indeego
          </h1>
        </AnimatedSection>
        <AnimatedSection delay={0.4}>
          <p className="text-primary-foreground/80 text-lg md:text-xl mb-8 font-body">
            All You Can Eat — Fine dining, exotic drinks & an aesthetically pleasing atmosphere.
          </p>
        </AnimatedSection>
        <AnimatedSection delay={0.6}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/menu">
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 gap-2">
                <Utensils size={18} /> Explore Menu
              </Button>
            </Link>
            <Link to="/auth">
              <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                Reserve a Table
              </Button>
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>

    {/* Social Proof */}
    <section className="bg-secondary section-padding">
      <div className="container mx-auto text-center">
        <AnimatedSection>
          <div className="flex items-center justify-center gap-1 mb-2">
            {[...Array(4)].map((_, i) => <Star key={i} size={24} className="fill-gold text-gold" />)}
            <Star size={24} className="text-gold" />
          </div>
          <p className="text-muted-foreground text-sm font-body">4.0 rating based on 88 reviews</p>
        </AnimatedSection>
      </div>
    </section>

    {/* Menu Preview */}
    <section className="section-padding">
      <div className="container mx-auto">
        <AnimatedSection>
          <div className="text-center mb-12">
            <p className="text-accent text-sm uppercase tracking-[0.2em] mb-2 font-body">Our Specialties</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">Signature Dishes</h2>
          </div>
        </AnimatedSection>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {menuPreview.map((item, i) => (
            <AnimatedSection key={item.name} delay={i * 0.1} direction="scale">
              <Link to="/menu" className="group block rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                <div className="aspect-square overflow-hidden">
                  <img src={item.img} alt={item.name} loading="lazy" width={800} height={800}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-4 bg-card">
                  <h3 className="font-display text-lg font-semibold text-card-foreground">{item.name}</h3>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
        <AnimatedSection delay={0.4}>
          <div className="text-center mt-10">
            <Link to="/menu">
              <Button variant="outline" className="gap-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                View Full Menu <ArrowRight size={16} />
              </Button>
            </Link>
          </div>
        </AnimatedSection>
      </div>
    </section>
  </div>
);

export default Index;
