import { useCart } from '../context/CartContext';
import { useUser } from '../context/UserContext';
import { useState } from 'react';

interface Pull {
  id: number;
  name: string;
  price: number;
  color: string;
  gradient: string;
  gradient2: string;
  description: string;
  features: string[];
  tissu: string;
}

const pulls: Pull[] = [
  {
    id: 401,
    name: 'Pull Cachemire — Douceur du Désert',
    price: 69.90,
    color: 'Beige Sable',
    gradient: 'from-[#D4C5B2] via-[#E8DCCF] to-[#C4B5A2]',
    gradient2: 'from-[#E8DCCF] via-[#D4C5B2] to-[#C9B896]',
    description: 'Un pull en cachemire doux et léger, parfait pour les soirées fraîches. Sa coupe ample et ses manches bouffantes apportent une touche d\'élégance décontractée.',
    features: ['Cachemire doux', 'Coupe ample', 'Manches bouffantes', 'Col rond'],
    tissu: 'Cachemire',
  },
  {
    id: 402,
    name: 'Pull Côtelé — Élégance Sobre',
    price: 59.90,
    color: 'Marron Glacé',
    gradient: 'from-[#8B7355] via-[#A08464] to-[#6B5335]',
    gradient2: 'from-[#A08464] via-[#8B7355] to-[#6B5335]',
    description: 'Pull côtelé près du corps qui sublime la silhouette avec sobriété. Son col montant et ses finitions dorées aux poignets en font une pièce raffinée.',
    features: ['Côtes fines', 'Près du corps', 'Col montant', 'Finitions dorées'],
    tissu: 'Laine mérinos',
  },
  {
    id: 403,
    name: 'Pull Oversize — Nuage de Coton',
    price: 54.90,
    color: 'Blanc Cassé',
    gradient: 'from-[#F5F0E8] via-[#FAF6EE] to-[#F0E8D8]',
    gradient2: 'from-[#F0E8D8] via-[#F5F0E8] to-[#E8DCC8]',
    description: 'Un pull oversize en coton biologique d\'une douceur infinie. Idéal pour un look décontracté chic, il se porte aussi bien avec un jean qu\'une jupe longue.',
    features: ['Coton bio', 'Coupe oversize', 'Ultra doux', 'Polyvalent'],
    tissu: 'Coton bio',
  },
  {
    id: 404,
    name: 'Pull Mohair — Brume du Matin',
    price: 74.90,
    color: 'Gris Perle',
    gradient: 'from-[#B8B0A8] via-[#C8C0B8] to-[#A8A098]',
    gradient2: 'from-[#C8C0B8] via-[#B8B0A8] to-[#A8A098]',
    description: 'Un pull en mohair vaporeux qui capture la lumière comme la brume matinale. Ses manches raglan et son col bateau apportent une touche romantique.',
    features: ['Mohair vaporeux', 'Manches raglan', 'Col bateau', 'Léger'],
    tissu: 'Mohair',
  },
  {
    id: 405,
    name: 'Pull Tunisien — Médina',
    price: 64.90,
    color: 'Bleu Indigo',
    gradient: 'from-[#4A5568] via-[#5A6578] to-[#3A4558]',
    gradient2: 'from-[#5A6578] via-[#4A5568] to-[#3A4558]',
    description: 'Inspiré des médinas tunisiennes, ce pull bleu indigo est tricoté en point traditionnel. Ses motifs géométriques subtils rappellent les zelliges.',
    features: ['Tricot traditionnel', 'Motifs géométriques', 'Col V', 'Authentique'],
    tissu: 'Laine vierge',
  },
  {
    id: 406,
    name: 'Pull Col Roulé — Oasis de Chaleur',
    price: 79.90,
    color: 'Vert Sauge',
    gradient: 'from-[#8B9A6E] via-[#9BAA7E] to-[#7B8A5E]',
    gradient2: 'from-[#9BAA7E] via-[#8B9A6E] to-[#7B8A5E]',
    description: 'Un pull col roulé en laine douce, parfait pour affronter l\'hiver avec style. Sa coupe droite et ses finitions côtelées en font un basique indispensable.',
    features: ['Col roulé', 'Laine chaude', 'Coupe droite', 'Finitions côtelées'],
    tissu: 'Laine d\'agneau',
  },
];

function PullVisual({ gradient, gradient2 }: { gradient: string; gradient2: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative scale-90">
        {/* Corps du pull */}
        <div className={`w-40 h-44 mx-auto bg-gradient-to-b ${gradient} opacity-90 rounded-t-[60px] rounded-b-2xl shadow-2xl relative`}>
          {/* Col */}
          <div className={`absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-10 bg-gradient-to-b ${gradient2} opacity-85 rounded-t-xl rounded-b-lg`}></div>
          {/* Ligne épaule */}
          <div className="absolute top-8 left-1/2 -translate-x-1/2 w-32 h-0.5 bg-white/20"></div>
          {/* Bas côtelé */}
          <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-36 h-3 bg-white/15 rounded-full"></div>
        </div>
        {/* Manches */}
        <div className={`absolute top-6 -left-6 w-8 h-36 bg-gradient-to-b ${gradient2} opacity-80 rounded-l-xl -rotate-12 shadow-lg`}></div>
        <div className={`absolute top-6 -right-6 w-8 h-36 bg-gradient-to-b ${gradient2} opacity-80 rounded-r-xl rotate-12 shadow-lg`}></div>
      </div>
    </div>
  );
}

export default function PullsPage({ onBack }: { onBack: () => void }) {
  const { addToCart } = useCart();
  const { currentUser, logout } = useUser();
  const { cartCount, setIsCartOpen } = useCart();
  const [selected, setSelected] = useState<Pull | null>(null);
  const [addedItems, setAddedItems] = useState<Set<number>>(new Set());
  const [size, setSize] = useState('M');
  const [searchOpen, setSearchOpen] = useState(false);

  const getInitials = () => {
    if (!currentUser) return '';
    return (currentUser.prenom?.charAt(0)?.toUpperCase() || '') + (currentUser.nom?.charAt(0)?.toUpperCase() || '');
  };

  const handleAddToCart = (pull: Pull) => {
    addToCart({ id: pull.id, name: `${pull.name} - Taille ${size}`, price: pull.price, image: '' });
    setAddedItems(prev => new Set(prev).add(pull.id));
    setTimeout(() => { setAddedItems(prev => { const n = new Set(prev); n.delete(pull.id); return n; }); }, 2000);
  };

  if (selected) {
    return (
      <div className="min-h-screen bg-beige-light">
        <div className="bg-white shadow-sm sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <button onClick={() => setSelected(null)} className="flex items-center gap-2 text-brown-dark hover:text-brown font-medium">
              <i className="fas fa-arrow-left"></i> Retour aux pulls
            </button>
            <h1 className="text-xl text-brown-dark font-bold" style={{ fontFamily: "'Aref Ruqaa', serif" }}>Sadanea Modesty</h1>
            <div className="w-20"></div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className={`rounded-3xl h-[500px] relative overflow-hidden brown-shadow-lg bg-gradient-to-br ${selected.gradient}`}>
              <PullVisual gradient={selected.gradient} gradient2={selected.gradient2} />
              <div className="absolute top-4 left-4 bg-beige-light/80 backdrop-blur-sm text-brown-dark text-xs font-bold px-3 py-1.5 rounded-full shadow">{selected.tissu}</div>
            </div>
            <div>
              <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">Pull</span>
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-brown-dark mt-2 mb-2">{selected.name}</h1>
              <p className="text-brown/60 text-sm mb-4">{selected.color} • {selected.tissu}</p>
              <div className="text-3xl font-bold text-brown-dark mb-6">{selected.price.toFixed(2)}€</div>
              <p className="text-brown/70 leading-relaxed mb-8">{selected.description}</p>
              <div className="bg-white rounded-2xl p-5 mb-6 brown-shadow-sm">
                <h3 className="font-serif font-bold text-brown-dark mb-3">Caractéristiques</h3>
                <ul className="space-y-2">{selected.features.map(f => (<li key={f} className="flex items-center gap-2 text-sm text-brown/70"><i className="fas fa-check-circle text-gold text-xs"></i>{f}</li>))}</ul>
              </div>
              <div className="mb-6"><h3 className="font-medium text-brown-dark mb-3">Taille</h3>
                <div className="flex gap-3">{['S','M','L','XL','XXL'].map(s => (<button key={s} onClick={() => setSize(s)} className={`w-12 h-12 rounded-xl font-medium transition-all ${size===s?'bg-brown-dark text-beige-light shadow-lg':'bg-white text-brown-dark border border-brown-light/20 hover:border-brown'}`}>{s}</button>))}</div>
              </div>
              <button onClick={() => handleAddToCart(selected)} className={`w-full py-4 rounded-full font-medium transition-all flex items-center justify-center gap-3 text-lg ${addedItems.has(selected.id)?'bg-green-500 text-white':'bg-brown-dark text-beige-light hover:bg-brown hover:shadow-xl'}`}>
                {addedItems.has(selected.id)?(<><i className="fas fa-check"></i>Ajouté au panier !</>):(<><i className="fas fa-shopping-bag"></i>Ajouter au panier — {selected.price.toFixed(2)}€</>)}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-beige-light">
      <div className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <button onClick={onBack} className="flex items-center gap-2 text-brown-dark hover:text-brown font-medium"><i className="fas fa-arrow-left"></i>Retour</button>
          <h1 className="text-xl md:text-2xl text-brown-dark font-bold" style={{ fontFamily: "'Aref Ruqaa', serif" }}><span className="text-gold">✦</span> Pulls</h1>
          <div className="flex items-center gap-2">
            {/* Search */}
            <button onClick={() => setSearchOpen(!searchOpen)} className="p-2 text-brown-dark hover:text-brown transition-colors">
              <i className="fas fa-search"></i>
            </button>
            {/* Compte */}
            {currentUser ? (
              <div className="w-8 h-8 bg-brown-dark text-beige-light rounded-full flex items-center justify-center text-xs font-bold">{getInitials()}</div>
            ) : (
              <button onClick={onBack} className="p-2 text-brown-dark hover:text-brown"><i className="fas fa-user"></i></button>
            )}
            {/* Panier */}
            <button onClick={() => setIsCartOpen(true)} className="p-2 text-brown-dark hover:text-brown relative">
              <i className="fas fa-shopping-bag"></i>
              {cartCount > 0 && <span className="absolute -top-1 -right-1 bg-gold text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">{cartCount}</span>}
            </button>
          </div>
        </div>
        {/* Barre recherche */}
        <div className={`overflow-hidden transition-all duration-300 ${searchOpen ? 'max-h-16 pb-3 px-4' : 'max-h-0'}`}>
          <input type="text" placeholder="Rechercher un pull..." className="w-full bg-beige border border-brown-light/30 rounded-full px-5 py-2 text-sm focus:outline-none focus:border-gold" />
        </div>
      </div>
      <div className="bg-gradient-to-r from-brown-dark via-brown to-brown-dark text-beige-light py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="text-gold text-sm tracking-[0.3em] uppercase">Prêt-à-porter</span>
          <h1 className="font-serif text-3xl md:text-5xl font-bold mt-2 mb-3">Pulls</h1>
          <p className="text-beige/60 max-w-xl mx-auto text-sm">6 modèles pour un hiver chic et chaleureux.</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {pulls.map((p, i) => (
            <div key={p.id} className="group bg-white rounded-2xl overflow-hidden brown-shadow hover:shadow-2xl hover:shadow-brown/15 transition-all duration-500 hover:-translate-y-2 cursor-pointer"
              onClick={() => setSelected(p)} style={{ animationDelay: `${i*0.1}s` }}>
              <div className={`h-72 sm:h-80 relative overflow-hidden bg-gradient-to-br ${p.gradient}`}>
                <PullVisual gradient={p.gradient} gradient2={p.gradient2} />
                <div className="absolute top-3 left-3"><span className="bg-beige-light/80 backdrop-blur-sm text-brown-dark text-[10px] font-bold px-2.5 py-1 rounded-full shadow">{p.tissu}</span></div>
              </div>
              <div className="p-5">
                <h3 className="font-serif text-base font-bold text-brown-dark mb-1 group-hover:text-brown transition-colors leading-snug">{p.name}</h3>
                <p className="text-xs text-brown/50 mb-1"><i className="fas fa-tshirt text-gold/60 mr-1"></i>{p.tissu}</p>
                <div className="flex flex-wrap gap-1 mb-3">
                  {p.features.slice(0,2).map(f => (<span key={f} className="text-[9px] bg-beige text-brown/60 px-2 py-0.5 rounded-full">{f}</span>))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-brown-dark">{p.price.toFixed(2)}€</span>
                  <span className="text-brown-light group-hover:text-brown transition-colors text-sm font-medium flex items-center gap-1">Voir<i className="fas fa-arrow-right text-xs group-hover:translate-x-1 transition-transform"></i></span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
