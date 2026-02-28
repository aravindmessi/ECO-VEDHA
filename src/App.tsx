import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import CarbonSection from './components/CarbonSection/CarbonSection';
import FeatureSection from './components/FeatureSection/FeatureSection';

export default function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <main>
        <Hero />
        <FeatureSection />
        <CarbonSection />
        
        {/* Additional sections could go here */}
        <section style={{ height: '50vh', background: '#1a1a1a', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
          <p style={{ opacity: 0.5, letterSpacing: '2px', textTransform: 'uppercase', fontSize: '0.8rem' }}>
            © 2026 EcoSecurities. All rights reserved.
          </p>
        </section>
      </main>
    </div>
  );
}
