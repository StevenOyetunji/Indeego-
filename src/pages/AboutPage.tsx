import AnimatedSection from '@/components/AnimatedSection';
import heroImg from '@/assets/hero-lounge.jpg';

const AboutPage = () => (
  <div className="pt-20">
    <section className="bg-primary text-primary-foreground section-padding text-center">
      <AnimatedSection>
        <p className="text-accent text-sm uppercase tracking-[0.2em] mb-2">Who We Are</p>
        <h1 className="font-display text-4xl md:text-5xl font-bold">About Us</h1>
      </AnimatedSection>
    </section>

    <section className="section-padding">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <AnimatedSection direction="left">
          <div className="rounded-lg overflow-hidden shadow-xl">
            <img src={heroImg} alt="Indeego Lounge" loading="lazy" width={1920} height={1080} className="w-full h-full object-cover" />
          </div>
        </AnimatedSection>
        <AnimatedSection direction="right" delay={0.2}>
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              Indeego Restaurant & Lounge
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed font-body">
              A Restaurant & Lounge that provides Hospitality, Promotes Leisure and High-end comfort with the use of good food, exotic drinks and a condusive, yet engaging space that is family friendly, and Aesthetically pleasing.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-6 text-center">
              {[
                { value: '88+', label: 'Reviews' },
                { value: '4.0', label: 'Rating' },
                { value: '100%', label: 'Family Friendly' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl font-bold text-accent">{stat.value}</p>
                  <p className="text-muted-foreground text-xs uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  </div>
);

export default AboutPage;
