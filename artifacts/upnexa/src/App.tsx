import { useEffect } from 'react';
import { Router, Route, Switch } from 'wouter';
import { ThemeProvider } from '@/context/ThemeContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HomePage } from '@/pages/HomePage';
import { AboutPage } from '@/pages/AboutPage';
import { ContactPage } from '@/pages/ContactPage';
import { ServicePage } from '@/pages/ServicePage';
import { FanniPage } from '@/pages/FanniPage';
import { SpendyPage } from '@/pages/SpendyPage';
import NotFound from '@/pages/not-found';

function ScrollToTop() {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);
  return null;
}

export default function App() {
  const base = (import.meta.env.BASE_URL ?? '/').replace(/\/$/, '');

  return (
    <ThemeProvider>
      <Router base={base}>
        <ScrollToTop />
        <Navbar />
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/about" component={AboutPage} />
          <Route path="/contact" component={ContactPage} />
          <Route path="/services/:slug" component={ServicePage} />
          <Route path="/products/fanni" component={FanniPage} />
          <Route path="/products/spendy" component={SpendyPage} />
          <Route component={NotFound} />
        </Switch>
        <Footer />
      </Router>
    </ThemeProvider>
  );
}
