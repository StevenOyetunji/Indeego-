import { useEffect, useRef, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Navigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { User, QrCode, Mail, Calendar } from 'lucide-react';
import AnimatedSection from '@/components/AnimatedSection';
import { Html5QrcodeScanner } from 'html5-qrcode';

const DashboardPage = () => {
  const { user, loading } = useAuth();
  const [scanResult, setScanResult] = useState<string | null>(null);
  const [showScanner, setShowScanner] = useState(false);
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);

  useEffect(() => {
    if (showScanner && !scannerRef.current) {
      const scanner = new Html5QrcodeScanner('qr-reader', { fps: 10, qrbox: 250 }, false);
      scanner.render(
        (text) => { setScanResult(text); scanner.clear(); setShowScanner(false); },
        () => {}
      );
      scannerRef.current = scanner;
    }
    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear().catch(() => {});
        scannerRef.current = null;
      }
    };
  }, [showScanner]);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-muted-foreground">Loading...</div>;
  if (!user) return <Navigate to="/auth" replace />;

  return (
    <div className="pt-20 min-h-screen bg-secondary">
      <section className="bg-primary text-primary-foreground section-padding text-center">
        <AnimatedSection>
          <p className="text-accent text-sm uppercase tracking-[0.2em] mb-2">Your Account</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold">Dashboard</h1>
        </AnimatedSection>
      </section>

      <section className="section-padding">
        <div className="container mx-auto max-w-3xl space-y-8">
          <AnimatedSection>
            <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
              <h2 className="font-display text-xl font-semibold text-card-foreground mb-4 flex items-center gap-2">
                <User size={20} className="text-accent" /> User Details
              </h2>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-3">
                  <Mail size={16} className="text-muted-foreground" />
                  <span className="text-muted-foreground">Email:</span>
                  <span className="text-card-foreground font-medium">{user.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar size={16} className="text-muted-foreground" />
                  <span className="text-muted-foreground">Joined:</span>
                  <span className="text-card-foreground font-medium">
                    {new Date(user.created_at).toLocaleDateString('en-NG', { year: 'numeric', month: 'long', day: 'numeric' })}
                  </span>
                </div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div className="bg-card rounded-lg border border-border p-6 shadow-sm">
              <h2 className="font-display text-xl font-semibold text-card-foreground mb-4 flex items-center gap-2">
                <QrCode size={20} className="text-accent" /> QR Code Scanner
              </h2>
              {scanResult ? (
                <div className="bg-secondary rounded-lg p-4">
                  <p className="text-sm text-muted-foreground mb-1">Scan Result:</p>
                  <p className="text-card-foreground font-medium break-all">{scanResult}</p>
                  <Button variant="outline" size="sm" className="mt-3 border-primary text-primary" onClick={() => { setScanResult(null); setShowScanner(true); }}>
                    Scan Again
                  </Button>
                </div>
              ) : showScanner ? (
                <div>
                  <div id="qr-reader" className="rounded-lg overflow-hidden" />
                  <Button variant="ghost" size="sm" className="mt-3" onClick={() => setShowScanner(false)}>Cancel</Button>
                </div>
              ) : (
                <Button className="bg-primary text-primary-foreground hover:bg-navy-light gap-2" onClick={() => setShowScanner(true)}>
                  <QrCode size={18} /> Start Scanning
                </Button>
              )}
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default DashboardPage;
