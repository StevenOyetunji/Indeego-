import { Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import AnimatedSection from '@/components/AnimatedSection';
import penneImg from '@/assets/chicken-chilli-penne.jpg';
import beefImg from '@/assets/grilled-beef.jpg';
import riceImg from '@/assets/native-rice.jpg';
import coladaImg from '@/assets/virgin-colada.jpg';

const menuItems = [
  { name: 'Chicken Chilli Penne', img: penneImg, description: 'Al dente penne pasta tossed with spiced chicken, fresh chilli peppers, and a rich tomato sauce.', price: '₦4,500' },
  { name: 'Grilled Beef', img: beefImg, description: 'Premium cut beef, perfectly grilled and served with roasted vegetables and herb butter.', price: '₦6,000' },
  { name: 'Native Rice & Protein', img: riceImg, description: 'Authentic Nigerian native rice with your choice of grilled chicken or peppered meat.', price: '₦3,800' },
  { name: 'Virgin Colada', img: coladaImg, description: 'A refreshing blend of coconut cream and pineapple juice — tropical paradise in a glass.', price: '₦2,500' },
];

const MenuPage = () => {
  const { user } = useAuth();

  return (
    <div className="pt-20">
      <section className="bg-primary text-primary-foreground section-padding text-center">
        <AnimatedSection>
          <p className="text-accent text-sm uppercase tracking-[0.2em] mb-2">Indeego</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold">Our Menu</h1>
        </AnimatedSection>
      </section>

      <section className="section-padding">
        <div className="container mx-auto">
          {!user && (
            <AnimatedSection>
              <div className="bg-secondary rounded-lg p-6 mb-10 text-center flex flex-col items-center gap-3">
                <Lock size={24} className="text-accent" />
                <p className="text-foreground font-body">Sign in to view full menu details, prices and scan our QR code.</p>
                <Link to="/auth">
                  <Button className="bg-primary text-primary-foreground hover:bg-navy-light">Sign In to Unlock</Button>
                </Link>
              </div>
            </AnimatedSection>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {menuItems.map((item, i) => (
              <AnimatedSection key={item.name} delay={i * 0.1} direction="scale">
                <div className="group rounded-lg overflow-hidden border border-border bg-card shadow-sm hover:shadow-lg transition-shadow duration-300">
                  <div className="aspect-video overflow-hidden">
                    <img src={item.img} alt={item.name} loading="lazy" width={800} height={800}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-xl font-semibold text-card-foreground mb-2">{item.name}</h3>
                    {user ? (
                      <>
                        <p className="text-muted-foreground text-sm mb-3">{item.description}</p>
                        <p className="text-accent font-bold text-lg">{item.price}</p>
                      </>
                    ) : (
                      <p className="text-muted-foreground text-sm italic">Sign in to see details & pricing</p>
                    )}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          {user && (
            <AnimatedSection delay={0.3}>
              <div className="mt-12 text-center">
                <p className="text-muted-foreground text-sm mb-2">View our full menu online</p>
                <a href="https://bit.ly" target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                    Full Menu (bit.ly)
                  </Button>
                </a>
              </div>
            </AnimatedSection>
          )}
        </div>
      </section>
    </div>
  );
};

export default MenuPage;
