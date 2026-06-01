import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import FeaturedProducts from './components/FeaturedProducts';
import Values from './components/Values';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import CookieConsent from './components/CookieConsent';
import BackToTop from './components/BackToTop';
import CartDrawer from './components/CartDrawer';
import NewsletterPopup from './components/NewsletterPopup';
import MobileMenu from './components/MobileMenu';
import AbayaPage from './components/AbayaPage';
import BurkiniPage from './components/BurkiniPage';
import KimonoPage from './components/KimonoPage';
import AccountPage from './components/AccountPage';
import AccountDashboard from './components/AccountDashboard';
import ContactPage from './components/ContactPage';
import RetoursPage from './components/RetoursPage';
import PolitiquePage from './components/PolitiquePage';
import CGVPage from './components/CGVPage';
import MentionsLegalesPage from './components/MentionsLegalesPage';
import AProposPage from './components/AProposPage';
import TracePage from './components/TracePage';
import PullsPage from './components/PullsPage';
import PantalonsPage from './components/PantalonsPage';
import JupesPage from './components/JupesPage';
import JupesMastourPage from './components/JupesMastourPage';
import SuiviPage from './components/SuiviPage';
import FAQPage from './components/FAQPage';
import AdminPage from './components/AdminPage';
import { CartProvider } from './context/CartContext';
import { UserProvider } from './context/UserContext';

type Page = 'home' | 'abayas' | 'burkinis' | 'kimonos' | 'account' | 'contact' | 'dashboard' | 'admin' | 'retours' | 'suivi' | 'faq' | 'politique' | 'cgv' | 'pulls' | 'pantalons' | 'jupes' | 'mentions' | 'apropos' | 'jupesmastour' | 'trace';

function HomePage({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return (
    <>
      <Header
        onNavigateToAccount={() => onNavigate('account')}
        onNavigateToDashboard={() => onNavigate('dashboard')}
        onNavigateToContact={() => onNavigate('contact')}
        onNavigateToAbayas={() => onNavigate('abayas')}
        onNavigateToBurkinis={() => onNavigate('burkinis')}
        onNavigateToKimonos={() => onNavigate('kimonos')}
        onNavigateToPulls={() => onNavigate('pulls')}
        onNavigateToPantalons={() => onNavigate('pantalons')}
        onNavigateToJupes={() => onNavigate('jupes')}
        onNavigateToJupesMastour={() => onNavigate('jupesmastour')}
        onNavigateToModel={(_, id) => {
          localStorage.setItem('sadanea-open-model', String(id));
          if (id >= 101 && id <= 105) onNavigate('abayas');
          else if (id >= 201 && id <= 205) onNavigate('burkinis');
          else if (id >= 301 && id <= 306) onNavigate('kimonos');
        }}
      />
      <main>
        <Hero />
        <Categories onNavigateToAbayas={() => onNavigate('abayas')} />
        <FeaturedProducts />
        <Values />
        <Newsletter />
      </main>
      <Footer onNavigateToContact={() => onNavigate('contact')} onNavigateToAdmin={() => onNavigate('admin')} onNavigateToRetours={() => onNavigate('retours')} onNavigateToSuivi={() => onNavigate('suivi')} onNavigateToFAQ={() => onNavigate('faq')} onNavigateToPolitique={() => onNavigate('politique')} onNavigateToCGV={() => onNavigate('cgv')} onNavigateToMentions={() => onNavigate('mentions')} onNavigateToAPropos={() => onNavigate('apropos')} onNavigateToTrace={() => onNavigate('trace')} />
    </>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  return (
    <UserProvider>
      <CartProvider>
        <div className="min-h-screen bg-beige-light overflow-x-hidden">
        {currentPage === 'home' && (
          <HomePage onNavigate={setCurrentPage} />
        )}
        {currentPage === 'abayas' && (
          <AbayaPage onBack={() => setCurrentPage('home')} />
        )}
        {currentPage === 'burkinis' && (
          <BurkiniPage onBack={() => setCurrentPage('home')} />
        )}
        {currentPage === 'kimonos' && (
          <KimonoPage onBack={() => setCurrentPage('home')} />
        )}
        {currentPage === 'account' && (
          <AccountPage
            onBack={() => setCurrentPage('home')}
            onLoginSuccess={() => setCurrentPage('dashboard')}
          />
        )}
        {currentPage === 'dashboard' && (
          <AccountDashboard
            onBack={() => setCurrentPage('home')}
            onLogout={() => setCurrentPage('home')}
          />
        )}
        {currentPage === 'contact' && (
          <ContactPage onBack={() => setCurrentPage('home')} />
        )}
        {currentPage === 'admin' && (
          <AdminPage onBack={() => setCurrentPage('home')} />
        )}
        {currentPage === 'retours' && (
          <RetoursPage onBack={() => setCurrentPage('home')} />
        )}
        {currentPage === 'suivi' && (
          <SuiviPage onBack={() => setCurrentPage('home')} />
        )}
        {currentPage === 'faq' && (
          <FAQPage onBack={() => setCurrentPage('home')} />
        )}
        {currentPage === 'politique' && (
          <PolitiquePage onBack={() => setCurrentPage('home')} />
        )}
        {currentPage === 'cgv' && (
          <CGVPage onBack={() => setCurrentPage('home')} />
        )}
        {currentPage === 'mentions' && (
          <MentionsLegalesPage onBack={() => setCurrentPage('home')} />
        )}
        {currentPage === 'apropos' && (
          <AProposPage onBack={() => setCurrentPage('home')} />
        )}
        {currentPage === 'trace' && (
          <TracePage onBack={() => setCurrentPage('home')} />
        )}
        {currentPage === 'pulls' && (
          <PullsPage onBack={() => setCurrentPage('home')} />
        )}
        {currentPage === 'pantalons' && (
          <PantalonsPage onBack={() => setCurrentPage('home')} />
        )}
        {currentPage === 'jupes' && (
          <JupesPage onBack={() => setCurrentPage('home')} />
        )}
        {currentPage === 'jupesmastour' && (
          <JupesMastourPage onBack={() => setCurrentPage('home')} />
        )}
        <BackToTop />
        <CartDrawer />
        <NewsletterPopup />
        <MobileMenu />
        <CookieConsent />
      </div>
    </CartProvider>
    </UserProvider>
  );
}
