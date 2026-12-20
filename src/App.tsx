import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { PracticeAreas } from '@/components/PracticeAreas';
import { Attorneys } from '@/components/Attorneys';
import { Team } from '@/components/Team';
import { Mentors } from '@/components/Mentors';
import { Results } from '@/components/Results';
import { WorkWithUs } from '@/components/WorkWithUs';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-ink-950">
      <Navbar />
      <main>
        <Hero />
        <About />
        <PracticeAreas />
        <Mentors />
        <Attorneys />
        <Team />
        <Results />
        <WorkWithUs />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
