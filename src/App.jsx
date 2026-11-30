import { useState, useRef, useCallback } from 'react';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { GetStartedDialog } from './components/GetStartedDialog';

export default function App() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [view, setView] = useState('form');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const triggerRef = useRef(null);

  const openDialog = useCallback((trigger) => {
    triggerRef.current = trigger || null;
    setView('form');
    setError('');
    setEmail('');
    setLoading(false);
    setDialogOpen(true);
  }, []);

  const closeDialog = useCallback(() => {
    setDialogOpen(false);
    setView('form');
    setError('');
    setEmail('');
    setLoading(false);
  }, []);

  const handleSubmit = useCallback((value) => {
    const v = value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
      setError('Enter a valid email address.');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setView('success');
    }, 900);
  }, []);

  return (
    <>
      <Nav onGetStarted={openDialog} />
      <main id="top">
        <Hero onGetStarted={openDialog} />
        <Features />
        <HowItWorks />
        <FinalCTA onGetStarted={openDialog} />
      </main>
      <Footer />
      <GetStartedDialog
        open={dialogOpen}
        onClose={closeDialog}
        onSubmit={handleSubmit}
        email={email}
        setEmail={setEmail}
        error={error}
        setError={setError}
        loading={loading}
        view={view}
        triggerRef={triggerRef}
      />
    </>
  );
}
