import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';

interface ProductHeaderProps {
  onBack: () => void;
  title: string;
  searchPlaceholder?: string;
  onNavigateToAbayas?: () => void;
  onNavigateToBurkinis?: () => void;
  onNavigateToKimonos?: () => void;
  onNavigateToPulls?: () => void;
  onNavigateToPantalons?: () => void;
  onNavigateToJupes?: () => void;
}

const searchSuggestions = [
  { label: 'Abayas Premium', keywords: ['abaya'], action: 'abayas' },
  { label: 'Burkinis Elegance', keywords: ['burkini'], action: 'burkinis' },
  { label: 'Kimonos Elegance', keywords: ['kimono'], action: 'kimonos' },
  { label: 'Pulls', keywords: ['pull'], action: 'pulls' },
  { label: 'Pantalons', keywords: ['pantalon'], action: 'pantalons' },
  { label: 'Jupes', keywords: ['jupe'], action: 'jupes' },
];

export default function ProductHeader({ onBack, title, searchPlaceholder = 'Rechercher...', onNavigateToAbayas, onNavigateToBurkinis, onNavigateToKimonos, onNavigateToPulls, onNavigateToPantalons, onNavigateToJupes }: ProductHeaderProps) {
  const { cartCount, setIsCartOpen } = useCart();
  const { currentUser, logout } = useUser();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [accountDropdown, setAccountDropdown] = useState(false);

  const getInitials = () => {
    if (!currentUser) return '';
    return (currentUser.prenom?.charAt(0)?.toUpperCase() || '') + (currentUser.nom?.charAt(0)?.toUpperCase() || '');
  };

  const filtered = searchQuery.trim()
    ? searchSuggestions.filter(s => s.label.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const handleAction = (action: string) => {
    setSearchOpen(false);
    setSearchQuery('');
    if (action === 'abayas') onNavigateToAbayas?.();
    if (action === 'burkinis') onNavigateToBurkinis?.();
    if (action === 'kimonos') onNavigateToKimonos?.();
    if (action === 'pulls') onNavigateToPulls?.();
    if (action === 'pantalons') onNavigateToPantalons?.();
    if (action === 'jupes') onNavigateToJupes?.();
  };

  return (
    <div className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <button onClick={onBack} className="flex items-center gap-2 text-brown-dark hover:text-brown font-medium"><i className="fas fa-arrow-left"></i>Retour</button>
        <h1 className="text-xl md:text-2xl text-brown-dark font-bold" style={{ fontFamily: "'Aref Ruqaa', serif" }}><span className="text-gold">✦</span> {title}</h1>
        <div className="flex items-center gap-2">
          <button onClick={() => setSearchOpen(!searchOpen)} className="p-2 text-brown-dark hover:text-brown transition-colors">
            <i className="fas fa-search"></i>
          </button>
          {currentUser ? (
            <div className="relative">
              <button onClick={() => setAccountDropdown(!accountDropdown)} className="w-8 h-8 bg-brown-dark text-beige-light rounded-full flex items-center justify-center text-xs font-bold">{getInitials()}</button>
              {accountDropdown && (
                <div className="absolute right-0 top-10 w-40 bg-white rounded-xl shadow-2xl border border-brown-light/10 py-2 z-50">
                  <p className="px-3 py-1 text-xs text-brown-dark border-b">{currentUser.prenom} {currentUser.nom}</p>
                  <button onClick={() => { setAccountDropdown(false); logout(); }} className="w-full text-left px-3 py-1.5 text-xs text-red-400 hover:bg-red-50">Déconnexion</button>
                </div>
              )}
            </div>
          ) : (
            <button onClick={onBack} className="p-2 text-brown-dark hover:text-brown"><i className="fas fa-user"></i></button>
          )}
          <button onClick={() => setIsCartOpen(true)} className="p-2 text-brown-dark hover:text-brown relative">
            <i className="fas fa-shopping-bag"></i>
            {cartCount > 0 && <span className="absolute -top-1 -right-1 bg-gold text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">{cartCount}</span>}
          </button>
        </div>
      </div>
      <div className={`overflow-hidden transition-all duration-300 ${searchOpen ? 'max-h-64 pb-3 px-4' : 'max-h-0'}`}>
        <div className="relative">
          <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder={searchPlaceholder} className="w-full bg-beige border border-brown-light/30 rounded-full px-5 py-2 text-sm focus:outline-none focus:border-gold" />
          {filtered.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-2xl border border-brown-light/10 overflow-hidden z-50">
              {filtered.map((s, i) => (
                <button key={i} onClick={() => handleAction(s.action)} className="w-full flex items-center gap-3 px-4 py-2.5 text-left text-sm text-brown-dark hover:bg-beige transition-colors">
                  <i className="fas fa-search text-brown/30 text-xs"></i>{s.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
