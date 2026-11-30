import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { navigate } from './router';

// Every "Get started" on the landing page opens the app's onboarding flow.
// (The old email waitlist dialog, components/GetStartedDialog.jsx, is no longer used.)
const startApp = () => navigate('/app/welcome');

export default function App() {
  return (
    <>
      <Nav onGetStarted={startApp} />
      <main id="top">
        <Hero onGetStarted={startApp} />
        <Features />
        <HowItWorks />
        <FinalCTA onGetStarted={startApp} />
      </main>
      <Footer />
    </>
  );
}
