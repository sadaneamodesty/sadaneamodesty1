import { useCart } from '../context/CartContext';
import { useState } from 'react';
import ProductHeader from './ProductHeader';

interface JupeMastour {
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

const jupesMastour: JupeMastour[] = [
  {
    id: 701,
    name: 'Jupe Mastour Plissée — Élégance Discrète',
    price: 59.90,
    color: 'Beige Sable',
    gradient: 'from-[#D4C5B2] via-[#E8DCCF] to-[#C4B5A2]',
    gradient2: 'from-[#E8DCCF] via-[#D4C5B2] to-[#C9B896]',
    description: 'Une jupe mastour plissée longue et ample, conçue pour une couverture parfaite. Son tissu fluide et opaque garantit élégance et pudeur.',
    features: ['Plissé ample', 'Longueur cheville', 'Taille élastiquée', 'Tissu opaque'],
    tissu: 'Mousseline opaque',
  },
  {
    id: 702,
    name: 'Jupe Mastour Droit — Bureau Modeste',
    price: 54.90,
    color: 'Marron Glacé',
    gradient: 'from-[#8B7355] via-[#A08464] to-[#6B5335]',
    gradient2: 'from-[#A08464] via-[#8B7355] to-[#6B5335]',
    description: 'La jupe mastour droite idéale pour le quotidien. Coupe sobre et élégante, fente arrière discrète pour une démarche aisée.',
    features: ['Coupe droite', 'Fente arrière', 'Longueur cheville', 'Respirante'],
    tissu: 'Crêpe épais',
  },
  {
    id: 703,
    name: 'Jupe Mastour Évasée — Jardin Secret',
    price: 64.90,
    color: 'Vert Olive',
    gradient: 'from-[#6B705C] via-[#8B9070] to-[#4A4F3E]',
    gradient2: 'from-[#8B9070] via-[#6B705C] to-[#4A4F3E]',
    description: 'Une jupe mastour évasée qui danse au vent. Sa coupe corolle et son tissu jacquard apportent volume et raffinement.',
    features: ['Coupe corolle', 'Volume ample', 'Jacquard', 'Longueur cheville'],
    tissu: 'Jacquard',
  },
  {
    id: 704,
    name: 'Jupe Mastour Portefeuille — Sultan',
    price: 69.90,
    color: 'Bordeaux',
    gradient: 'from-[#722F37] via-[#823F47] to-[#621F27]',
    gradient2: 'from-[#823F47] via-[#722F37] to-[#621F27]',
    description: 'Inspirée des tenues de sultan, cette jupe mastour portefeuille en satin capture la lumière. Noeud latéral ajustable.',
    features: ['Satin', 'Noeud latéral', 'Ajustable', 'Longueur cheville'],
    tissu: 'Satin',
  },
  {
    id: 705,
    name: 'Jupe Mastour Rayée — Nautique',
    price: 49.90,
    color: 'Bleu Marine',
    gradient: 'from-[#2C3E50] via-[#3C4E60] to-[#1C2E40]',
    gradient2: 'from-[#3C4E60] via-[#2C3E50] to-[#1C2E40]',
    description: 'Une jupe mastour rayée élégante aux inspirations nautiques. Taille élastiquée confortable et tissu doux au toucher.',
    features: ['Rayée', 'Taille élastique', 'Douce', 'Longueur cheville'],
    tissu: 'Coton doux',
  },
  {
    id: 706,
    name: 'Jupe Mastour Nuit — Étoile du Soir',
    price: 74.90,
    color: 'Noir Intense',
    gradient: 'from-[#2D2D2D] via-[#3D3D3D] to-[#1A1A1A]',
    gradient2: 'from-[#4A4A4A] via-[#3D3D3D] to-[#1A1A1A]',
    description: 'La jupe mastour de cérémonie par excellence. Noir intense, finitions dorées discrètes à l\'ourlet pour une allure majestueuse.',
    features: ['Finitions dorées', 'Cérémonie', 'Élégante', 'Longueur cheville'],
    tissu: 'Crêpe de soie',
  },
];

function JupeMastourVisual({ gradient, gradient2 }: { gradient: string; gradient2: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative scale-90">
        <div className={`w-28 h-5 mx-auto bg-gradient-to-b ${gradient2} opacity-90 rounded-t-lg shadow-lg`}></div>
        <div className={`w-28 h-10 mx-auto bg-gradient-to-b ${gradient} opacity-85 shadow-xl relative -mt-0.5`}>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-8 bg-white/15"></div>
        </div>
        <div className={`w-42 h-52 mx-auto bg-gradient-to-b ${gradient} opacity-80 rounded-b-3xl shadow-xl relative -mt-1`} style={{ clipPath: 'polygon(15% 0%, 85% 0%, 100% 100%, 0% 100%)' }}>
        </div>
        <div className={`w-46 h-2 mx-auto bg-gradient-to-b ${gradient2} opacity-70 rounded-b-full -mt-1`}></div>
      </div>
    </div>
  );
}

export default function JupesMastourPage({ onBack }: { onBack: () => void }) {
  const { addToCart } = useCart();
  const [selected, setSelected] = useState<JupeMastour | null>(null);
  const [addedItems, setAddedItems] = useState<Set<number>>(new Set());
  const [size, setSize] = useState('M');

  const handleAddToCart = (j: JupeMastour) => {
    addToCart({ id: j.id, name: `${j.name} - Taille ${size}`, price: j.price, image: '' });
    setAddedItems(prev => new Set(prev).add(j.id));
    setTimeout(() => { setAddedItems(prev => { const n = new Set(prev); n.delete(j.id); return n; }); }, 2000);
  };

  if (selected) {
    return (
      <div className="min-h-screen bg-beige-light">
        <ProductHeader onBack={() => setSelected(null)} title="Jupes Mastour" searchPlaceholder="Rechercher une jupe mastour..." />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className={`rounded-3xl h-[500px] relative overflow-hidden brown-shadow-lg bg-gradient-to-br ${selected.gradient}`}>
              <JupeMastourVisual gradient={selected.gradient} gradient2={selected.gradient2} />
              <div className="absolute top-4 left-4 bg-beige-light/80 backdrop-blur-sm text-brown-dark text-xs font-bold px-3 py-1.5 rounded-full">{selected.tissu}</div>
            </div>
            <div>
              <span className="text-gold text-sm tracking-[0.3em] uppercase">Jupe Mastour</span>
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
      <ProductHeader onBack={onBack} title="Jupes Mastour" searchPlaceholder="Rechercher une jupe mastour..." />
      <div className="bg-gradient-to-r from-brown-dark via-brown to-brown-dark text-beige-light py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="text-gold text-sm tracking-[0.3em] uppercase">Prêt-à-porter</span>
          <h1 className="font-serif text-3xl md:text-5xl font-bold mt-2 mb-3">Jupes Mastour</h1>
          <p className="text-beige/60 max-w-xl mx-auto text-sm">6 modèles alliant élégance et couverture parfaite.</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {jupesMastour.map((j, i) => (
            <div key={j.id} className="group bg-white rounded-2xl overflow-hidden brown-shadow hover:shadow-2xl hover:shadow-brown/15 transition-all duration-500 hover:-translate-y-2 cursor-pointer"
              onClick={() => setSelected(j)} style={{ animationDelay: `${i*0.1}s` }}>
              <div className={`h-72 sm:h-80 relative overflow-hidden bg-gradient-to-br ${j.gradient}`}>
                <JupeMastourVisual gradient={j.gradient} gradient2={j.gradient2} />
                <div className="absolute top-3 left-3"><span className="bg-beige-light/80 backdrop-blur-sm text-brown-dark text-[10px] font-bold px-2.5 py-1 rounded-full">{j.tissu}</span></div>
              </div>
              <div className="p-5">
                <h3 className="font-serif text-base font-bold text-brown-dark mb-1 group-hover:text-brown transition-colors leading-snug">{j.name}</h3>
                <p className="text-xs text-brown/50 mb-1"><i className="fas fa-tshirt text-gold/60 mr-1"></i>{j.tissu}</p>
                <div className="flex flex-wrap gap-1 mb-3">
                  {j.features.slice(0,2).map(f => (<span key={f} className="text-[9px] bg-beige text-brown/60 px-2 py-0.5 rounded-full">{f}</span>))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-brown-dark">{j.price.toFixed(2)}€</span>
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
