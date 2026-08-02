import { Router, Route, Switch } from 'wouter';
import { ThemeProvider } from '@/context/ThemeContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HomePage } from '@/pages/HomePage';
import { FanniPage } from '@/pages/FanniPage';
import { SpendyPage } from '@/pages/SpendyPage';
import NotFound from '@/pages/not-found';

/* ─── Shared page chrome (background, orbs, navbar) ─── */
function HomeShell() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-white dark:bg-[#160E45]">

      {/* ── Full-page vivid-purple canvas ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 hidden dark:block"
        style={{
          background: [
            'radial-gradient(ellipse 120% 65% at 50% -10%, rgba(120,100,255,0.85) 0%, rgba(91,77,255,0.4) 35%, transparent 65%)',
            'radial-gradient(ellipse 60% 50% at -8% 50%, rgba(139,120,255,0.45) 0%, transparent 60%)',
            'radial-gradient(ellipse 60% 50% at 108% 50%, rgba(100,80,240,0.38) 0%, transparent 60%)',
            'radial-gradient(ellipse 80% 50% at 50% 110%, rgba(60,40,180,0.55) 0%, transparent 60%)',
            '#160E45',
          ].join(', '),
        }}
      />

      {/* ── Animated aurora orbs ── */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 hidden overflow-hidden dark:block">
        <div
          className="absolute -top-32 left-1/2 h-[70rem] w-[70rem] -translate-x-1/2 rounded-full animate-aurora"
          style={{
            background: 'radial-gradient(circle, rgba(120,100,255,0.7) 0%, rgba(91,77,255,0.3) 40%, transparent 70%)',
            filter: 'blur(70px)',
            opacity: 0.65,
          }}
        />
        <div
          className="absolute top-1/3 -left-40 h-[50rem] w-[50rem] rounded-full animate-aurora"
          style={{
            background: 'radial-gradient(circle, rgba(150,130,255,0.65) 0%, transparent 70%)',
            filter: 'blur(90px)',
            opacity: 0.45,
            animationDelay: '7s',
          }}
        />
        <div
          className="absolute bottom-1/3 -right-40 h-[55rem] w-[55rem] rounded-full animate-aurora"
          style={{
            background: 'radial-gradient(circle, rgba(80,60,220,0.65) 0%, transparent 70%)',
            filter: 'blur(90px)',
            opacity: 0.45,
            animationDelay: '13s',
          }}
        />
        <div
          className="absolute -bottom-20 left-1/2 h-[40rem] w-[40rem] -translate-x-1/2 rounded-full animate-aurora"
          style={{
            background: 'radial-gradient(circle, rgba(100,80,255,0.55) 0%, transparent 70%)',
            filter: 'blur(100px)',
            opacity: 0.35,
            animationDelay: '4s',
          }}
        />
      </div>

      {/* ── Subtle dot-grid overlay ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 hidden dark:block"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.12) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 30%, black 30%, transparent 75%)',
          maskImage: 'radial-gradient(ellipse at 50% 30%, black 30%, transparent 75%)',
        }}
      />

      <Navbar />
      <HomePage />
      <Footer />
    </div>
  );
}

/* ─── Fanni page shell (dark purple always) ─── */
function FanniShell() {
  return (
    <>
      <Navbar />
      <FanniPage />
    </>
  );
}

export default function App() {
  // Strip trailing slash from BASE_URL so wouter base works correctly
  const base = (import.meta.env.BASE_URL ?? '/').replace(/\/$/, '');

  return (
    <ThemeProvider>
      <Router base={base}>
        <Switch>
          <Route path="/" component={HomeShell} />
          <Route path="/fanni" component={FanniShell} />
          <Route path="/spendy">
            <Navbar />
            <SpendyPage />
          </Route>
          <Route component={NotFound} />
        </Switch>
      </Router>
    </ThemeProvider>
  );
}
