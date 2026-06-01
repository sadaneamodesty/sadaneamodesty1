import { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';

const menuItems = ['Accueil', 'Abayas', 'Burkinis', 'Kimonos'];

interface SubMenuItem {
  label: string;
  href: string;
  action?: () => void;
}

const pretAPorterSubmenu: SubMenuItem[] = [
  { label: 'Pulls', href: '#', action: undefined },
  { label: 'Pantalons', href: '#' },
  { label: 'Jupes Mastour', href: '#' },
];

export default function Header({ onNavigateToAccount, onNavigateToContact, onNavigateToDashboard, onNavigateToAbayas, onNavigateToBurkinis, onNavigateToKimonos, onNavigateToModel, onNavigateToPulls, onNavigateToPantalons, onNavigateToJupes, onNavigateToJupesMastour }: { onNavigateToAccount?: () => void; onNavigateToContact?: () => void; onNavigateToDashboard?: () => void; onNavigateToAbayas?: () => void; onNavigateToBurkinis?: () => void; onNavigateToKimonos?: () => void; onNavigateToModel?: (page: string, id: number) => void; onNavigateToPulls?: () => void; onNavigateToPantalons?: () => void; onNavigateToJupes?: () => void; onNavigateToJupesMastour?: () => void }) {
  const { currentUser, logout } = useUser();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { cartCount, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountDropdown, setAccountDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Memoisation des actions pour eviter les recreations
  const goAbayas = () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToAbayas?.(); };
  const goBurkinis = () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToBurkinis?.(); };
  const goKimonos = () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToKimonos?.(); };

  const goModel = (page: string, id: number) => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToModel?.(page, id); };

  const searchSuggestions = [
    { label: 'Abayas Premium', icon: 'fa-star', action: goAbayas },
    { label: 'Abaya Nid d\'Abeille — Edition Dune', icon: 'fa-tshirt', action: () => goModel('abayas', 101) },
    { label: 'Abaya Mousseline — Bijoux du Sultan', icon: 'fa-tshirt', action: () => goModel('abayas', 102) },
    { label: 'Abaya Crepe — L\'Andalouse', icon: 'fa-tshirt', action: () => goModel('abayas', 103) },
    { label: 'Abaya Jersey — Fontaine Bleue', icon: 'fa-tshirt', action: () => goModel('abayas', 104) },
    { label: 'Abaya Lin — Oasis de Paix', icon: 'fa-tshirt', action: () => goModel('abayas', 105) },
    { label: 'Burkinis Elegance', icon: 'fa-water', action: goBurkinis },
    { label: 'Burkini Floral — Jardin d\'Orient', icon: 'fa-tshirt', action: () => goModel('burkinis', 201) },
    { label: 'Burkini Turquoise — Lagoon', icon: 'fa-tshirt', action: () => goModel('burkinis', 202) },
    { label: 'Burkini Corail — Medina', icon: 'fa-tshirt', action: () => goModel('burkinis', 203) },
    { label: 'Burkini Noir — Perle Noire', icon: 'fa-tshirt', action: () => goModel('burkinis', 204) },
    { label: 'Burkini Blanc — Nacre', icon: 'fa-tshirt', action: () => goModel('burkinis', 205) },
    { label: 'Kimonos Elegance', icon: 'fa-star', action: goKimonos },
    { label: 'Kimono Dune Dore', icon: 'fa-tshirt', action: () => goModel('kimonos', 301) },
    { label: 'Kimono Sultane', icon: 'fa-tshirt', action: () => goModel('kimonos', 302) },
    { label: 'Kimono Nuit Etoilee', icon: 'fa-tshirt', action: () => goModel('kimonos', 303) },
    { label: 'Kimono Vague', icon: 'fa-tshirt', action: () => goModel('kimonos', 304) },
    { label: 'Kimono Olive', icon: 'fa-tshirt', action: () => goModel('kimonos', 305) },
    { label: 'Kimono Rose des Sables', icon: 'fa-tshirt', action: () => goModel('kimonos', 306) },
    { label: 'Pulls', icon: 'fa-star', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToPulls?.(); } },
    { label: 'Pull Cachemire — Douceur du Désert', icon: 'fa-tshirt', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToPulls?.(); } },
    { label: 'Pull Côtelé — Élégance Sobre', icon: 'fa-tshirt', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToPulls?.(); } },
    { label: 'Pull Oversize — Nuage de Coton', icon: 'fa-tshirt', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToPulls?.(); } },
    { label: 'Pull Mohair — Brume du Matin', icon: 'fa-tshirt', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToPulls?.(); } },
    { label: 'Pull Tunisien — Médina', icon: 'fa-tshirt', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToPulls?.(); } },
    { label: 'Pull Col Roulé — Oasis de Chaleur', icon: 'fa-tshirt', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToPulls?.(); } },
    { label: 'Pantalons', icon: 'fa-star', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToPantalons?.(); } },
    { label: 'Pantalon Fluide — Brise du Désert', icon: 'fa-tshirt', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToPantalons?.(); } },
    { label: 'Pantalon Droit — Élégance Sobre', icon: 'fa-tshirt', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToPantalons?.(); } },
    { label: 'Pantalon Palazzo — Nuit du Caire', icon: 'fa-tshirt', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToPantalons?.(); } },
    { label: 'Pantalon Cargo — Aventure Saharienne', icon: 'fa-tshirt', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToPantalons?.(); } },
    { label: 'Pantalon Linen — Brise Marine', icon: 'fa-tshirt', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToPantalons?.(); } },
    { label: 'Pantalon Jogger — Douceur du Soir', icon: 'fa-tshirt', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToPantalons?.(); } },
    { label: 'Jupes', icon: 'fa-star', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToJupes?.(); } },
    { label: 'Jupe Plissée — Souffle du Désert', icon: 'fa-tshirt', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToJupes?.(); } },
    { label: 'Jupe Droite — Élégance du Bureau', icon: 'fa-tshirt', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToJupes?.(); } },
    { label: 'Jupe Portefeuille — Soirée à Marrakech', icon: 'fa-tshirt', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToJupes?.(); } },
    { label: 'Jupe Évasée — Jardin Andalou', icon: 'fa-tshirt', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToJupes?.(); } },
    { label: 'Jupe Longue — Rivages du Nil', icon: 'fa-tshirt', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToJupes?.(); } },
    { label: 'Jupe Crayon — Nuit du Caire', icon: 'fa-tshirt', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToJupes?.(); } },
    { label: 'Jupes Mastour', icon: 'fa-star', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToJupesMastour?.(); } },
    { label: 'Jupe Mastour Plissée — Élégance Discrète', icon: 'fa-tshirt', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToJupesMastour?.(); } },
    { label: 'Jupe Mastour Droit — Bureau Modeste', icon: 'fa-tshirt', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToJupesMastour?.(); } },
    { label: 'Jupe Mastour Évasée — Jardin Secret', icon: 'fa-tshirt', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToJupesMastour?.(); } },
    { label: 'Jupe Mastour Portefeuille — Sultan', icon: 'fa-tshirt', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToJupesMastour?.(); } },
    { label: 'Jupe Mastour Rayée — Nautique', icon: 'fa-tshirt', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToJupesMastour?.(); } },
    { label: 'Jupe Mastour Nuit — Étoile du Soir', icon: 'fa-tshirt', action: () => { setSearchOpen(false); setSearchQuery(''); setShowSuggestions(false); onNavigateToJupesMastour?.(); } },
  ];

  // Dedoublonner les labels
  const uniqueLabels = new Set<string>();
  const uniqueSuggestions = searchSuggestions.filter(s => {
    if (uniqueLabels.has(s.label)) return false;
    uniqueLabels.add(s.label);
    return true;
  });

  const filteredSuggestions = searchQuery.trim()
    ? uniqueSuggestions.filter(s => s.label.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 8)
    : [];

  const getInitials = (): string => {
    if (!currentUser) return '';
    const p = currentUser.prenom?.charAt(0)?.toUpperCase() || '';
    const n = currentUser.nom?.charAt(0)?.toUpperCase() || '';
    return p + n;
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getHref = (item: string) => {
    const map: Record<string, string> = {
      'Accueil': '#',
      'Abayas': '#abayas-page',
      'Burkinis': '#categories',
      'Kimonos': '#categories',


    };
    return map[item] || '#';
  };

  const handleNavClick = (e: React.MouseEvent, item: string) => {
    if (item === 'Contact') {
      e.preventDefault();
      onNavigateToContact?.();
    }
    if (item === 'Abayas') {
      e.preventDefault();
      onNavigateToAbayas?.();
    }
    if (item === 'Burkinis') {
      e.preventDefault();
      onNavigateToBurkinis?.();
    }
    if (item === 'Kimonos') {
      e.preventDefault();
      onNavigateToKimonos?.();
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-beige-light/95 backdrop-blur-md shadow-lg shadow-brown/5 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        {/* Top bar */}
        <div className={`${scrolled ? 'hidden' : 'block'} bg-brown-dark text-beige text-xs py-1.5 text-center tracking-wider transition-all italic`}>
          <span className="animate-pulse inline-block mr-2">✦</span>
          Livraison offerte a partir de 100€
          <span className="animate-pulse inline-block ml-2">✦</span>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden text-brown-dark hover:text-brown transition-colors p-2"
              aria-label="Menu"
            >
              <i className="fas fa-bars text-xl"></i>
            </button>

            {/* Logo */}
            <div className="flex-shrink-0 text-center lg:text-left">
              <a href="#" className="block group">
                <h1 className="relative inline-block">
                  <span className="block text-3xl md:text-4xl text-brown-dark font-bold tracking-wider" style={{ fontFamily: "'Aref Ruqaa', serif" }}>
                    <span className="text-gold align-middle text-xl md:text-2xl">✦ </span>
                    Sadanea
                    <span className="text-gold align-middle text-xl md:text-2xl"> ✦</span>
                  </span>
                  <span className="block text-lg md:text-xl text-brown tracking-[0.3em] uppercase" style={{ fontFamily: "'Aref Ruqaa', serif", marginTop: '-4px' }}>
                    Modesty
                  </span>
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-12 h-px bg-gradient-to-r from-transparent via-gold to-transparent"></span>
                </h1>
              </a>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {menuItems.map(item => {
                if (item === 'Kimonos') {
                  return (
                    <span key={item}>
                      {/* Pret-a-porter au-dessus de Kimonos */}
                      <span className="relative group inline-block">
                        <span className="px-3 py-2 text-sm text-brown-dark hover:text-brown transition-colors cursor-pointer font-medium tracking-wide flex items-center gap-1">
Prêt-à-porter
                          <i className="fas fa-chevron-down text-[8px] text-brown/40 group-hover:text-gold transition-colors ml-0.5"></i>
                          <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-3/4"></span>
                        </span>
                        <div className="absolute top-full left-0 mt-1 w-44 bg-white rounded-xl shadow-2xl border border-brown-light/10 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                          {pretAPorterSubmenu.map(sub => (
                            <a key={sub.label} href={sub.href} onClick={(e) => { e.preventDefault(); if (sub.label === 'Pulls') onNavigateToPulls?.(); if (sub.label === 'Pantalons') onNavigateToPantalons?.(); if (sub.label === 'Jupes') onNavigateToJupes?.(); if (sub.label === 'Jupes Mastour') onNavigateToJupesMastour?.(); }} className="block px-4 py-2.5 text-sm text-brown-dark hover:bg-beige hover:text-brown transition-colors">
                              <i className="fas fa-chevron-right text-[8px] text-gold mr-2"></i>{sub.label}
                            </a>
                          ))}
                        </div>
                      </span>
                      <a
                        href={getHref(item)}
                        onClick={(e) => handleNavClick(e, item)}
                        className="px-3 py-2 text-sm text-brown-dark hover:text-brown transition-colors relative group font-medium tracking-wide"
                      >
                        {item}
                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-3/4"></span>
                      </a>
                    </span>
                  );
                }
                return (
                  <a
                    key={item}
                    href={getHref(item)}
                    onClick={(e) => handleNavClick(e, item)}
                    className="px-3 py-2 text-sm text-brown-dark hover:text-brown transition-colors relative group font-medium tracking-wide"
                  >
                    {item}
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-3/4"></span>
                  </a>
                );
              })}
            </nav>

            {/* Right icons */}
            <div className="flex items-center space-x-1 md:space-x-3">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 text-brown-dark hover:text-brown transition-colors"
                aria-label="Rechercher"
              >
                <i className="fas fa-search"></i>
              </button>

              {currentUser ? (
                <div className="relative hidden sm:block">
                  <button
                    onClick={() => setAccountDropdown(!accountDropdown)}
                    className="w-9 h-9 bg-brown-dark text-beige-light rounded-full flex items-center justify-center text-sm font-bold hover:bg-brown transition-colors"
                    aria-label="Mon compte"
                    title={`${currentUser.prenom} ${currentUser.nom}`}
                  >
                    {getInitials()}
                  </button>
                  {accountDropdown && (
                    <div className="absolute right-0 top-12 w-48 bg-white rounded-xl shadow-2xl border border-brown-light/10 py-2 z-50">
                      <p className="px-4 py-2 text-sm text-brown-dark border-b border-brown-light/10">
                        {currentUser.prenom} {currentUser.nom}
                      </p>
                      <button
                        onClick={() => { setAccountDropdown(false); onNavigateToDashboard?.(); }}
                        className="w-full text-left px-4 py-2 text-sm text-brown/70 hover:bg-beige hover:text-brown-dark transition-colors"
                      >
                        <i className="fas fa-user-circle mr-2"></i>Mon compte
                      </button>
                      <button
                        onClick={() => { setAccountDropdown(false); logout(); }}
                        className="w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-red-50 transition-colors"
                      >
                        <i className="fas fa-sign-out-alt mr-2"></i>Deconnexion
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <button
                  onClick={onNavigateToAccount}
                  className="p-2 text-brown-dark hover:text-brown transition-colors hidden sm:block"
                  aria-label="Compte"
                >
                  <i className="fas fa-user"></i>
                </button>
              )}

              <button
                onClick={() => setIsCartOpen(true)}
                className="p-2 text-brown-dark hover:text-brown transition-colors relative"
                aria-label="Panier"
              >
                <i className="fas fa-shopping-bag"></i>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gold text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold animate-fade-in-up">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Search bar */}
          <div className={`transition-all duration-300 ${searchOpen ? 'max-h-96 mt-3 pb-2' : 'max-h-0 overflow-hidden'}`}>
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setShowSuggestions(true); }}
                onFocus={() => setShowSuggestions(true)}
                placeholder="Rechercher une abaya, un burkini, un kimono..."
                className="w-full bg-beige border border-brown-light/30 rounded-full px-5 py-2.5 text-brown-dark placeholder-brown-light/60 text-sm focus:outline-none focus:border-gold transition-all"
              />
              <button onClick={() => {
                if (filteredSuggestions.length > 0) {
                  filteredSuggestions[0].action();
                }
              }} className="absolute right-3 top-1/2 -translate-y-1/2 text-brown-light hover:text-brown">
                <i className="fas fa-search"></i>
              </button>
              {/* Suggestions */}
              {(showSuggestions && filteredSuggestions.length > 0) && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-brown-light/10 overflow-hidden z-50">
                  {filteredSuggestions.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => s.action()}
                      className="w-full flex items-center gap-3 px-4 py-3 text-left text-sm text-brown-dark hover:bg-beige transition-colors border-b border-brown-light/5 last:border-0"
                    >
                      <i className={`fas ${s.icon} text-brown/40 text-xs w-4`}></i>
                      {s.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}></div>
          <div className="absolute left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-beige-light shadow-2xl animate-fade-in-up">
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-arabic text-xl text-brown-dark font-bold">Menu</h2>
                <button onClick={() => setMobileMenuOpen(false)} className="text-brown-dark hover:text-brown text-2xl">
                  <i className="fas fa-times"></i>
                </button>
              </div>
              <nav className="space-y-1">
                {menuItems.map(item => (
                  <a
                    key={item}
                    href={getHref(item)}
                    onClick={(e) => {
                      if (item === 'Contact') {
                        e.preventDefault();
                        onNavigateToContact?.();
                      }
                      if (item === 'Abayas') {
                        e.preventDefault();
                        onNavigateToAbayas?.();
                      }
                      if (item === 'Burkinis') {
                        e.preventDefault();
                        onNavigateToBurkinis?.();
                      }
                      if (item === 'Kimonos') {
                        e.preventDefault();
                        onNavigateToKimonos?.();
                      }
                      setMobileMenuOpen(false);
                    }}
                    className="block px-4 py-3 text-brown-dark hover:bg-beige hover:text-brown rounded-lg transition-colors font-medium"
                  >
                    <i className="fas fa-chevron-right text-xs text-gold mr-2"></i>
                    {item}
                  </a>
                ))}
                {/* Pret-a-porter mobile */}
                <p className="px-4 py-2 text-xs text-brown/50 uppercase tracking-wider font-medium mt-2">Pret-a-porter</p>
                {pretAPorterSubmenu.map(sub => (
                  <a key={sub.label} href={sub.href} onClick={() => { if (sub.label === 'Pulls') onNavigateToPulls?.(); if (sub.label === 'Pantalons') onNavigateToPantalons?.(); if (sub.label === 'Jupes') onNavigateToJupes?.(); if (sub.label === 'Jupes Mastour') onNavigateToJupesMastour?.(); setMobileMenuOpen(false); }}
                    className="block px-6 py-2.5 text-brown-dark hover:bg-beige hover:text-brown rounded-lg transition-colors font-medium text-sm">
                    <i className="fas fa-chevron-right text-[8px] text-gold mr-2"></i>{sub.label}
                  </a>
                ))}
              </nav>
              <div className="mt-8 pt-6 border-t border-brown-light/20">
                <a
                  href="#"
                  onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); onNavigateToAccount?.(); }}
                  className="flex items-center gap-3 px-4 py-3 text-brown-dark hover:text-brown transition-colors"
                >
                  <i className="fas fa-user w-5 text-center"></i>
                  Mon compte
                </a>
                <a href="#" className="flex items-center gap-3 px-4 py-3 text-brown-dark hover:text-brown transition-colors">
                  <i className="fas fa-heart w-5 text-center"></i>
                  Favoris
                </a>
                <a href="#" onClick={(e) => { e.preventDefault(); setMobileMenuOpen(false); onNavigateToContact?.(); }}
                  className="flex items-center gap-3 px-4 py-3 text-brown-dark hover:text-brown transition-colors"
                >
                  <i className="fas fa-envelope w-5 text-center"></i>
                  Contact
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
