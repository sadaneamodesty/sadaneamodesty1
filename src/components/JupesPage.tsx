import { useCart } from '../context/CartContext';
import { useState } from 'react';
import ProductHeader from './ProductHeader';

interface Jupe {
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

const jupes: Jupe[] = [
  {
    id: 601,
    name: 'Jupe Plissée — Souffle du Désert',
    price: 54.90,
    color: 'Beige Sable',
    gradient: 'from-[#D4C5B2] via-[#E8DCCF] to-[#C4B5A2]',
    gradient2: 'from-[#E8DCCF] via-[#D4C5B2] to-[#C9B896]',
    description: 'Une jupe plissée vaporeuse qui danse à chaque pas. Sa coupe midi et sa taille élastiquée offrent élégance et confort.',
    features: ['Plissé vaporeux', 'Coupe midi', 'Taille élastiquée', 'Polyvalente'],
    tissu: 'Mousseline',
  },
  {
    id: 602,
    name: 'Jupe Droite — Élégance du Bureau',
    price: 49.90,
    color: 'Marron Glacé',
    gradient: 'from-[#8B7355] via-[#A08464] to-[#6B5335]',
    gradient2: 'from-[#A08464] via-[#8B7355] to-[#6B5335]',
    description: 'La jupe droite indispensable. En crêpe fluide, elle se porte aussi bien au bureau qu\'en soirée. Fente arrière discrète.',
    features: ['Crêpe fluide', 'Fente arrière', 'Coupe droite', 'Bureau/Soirée'],
    tissu: 'Crêpe',
  },
  {
    id: 603,
    name: 'Jupe Portefeuille — Soirée à Marrakech',
    price: 59.90,
    color: 'Corail',
    gradient: 'from-[#E07B6C] via-[#E89080] to-[#C96A5C]',
    gradient2: 'from-[#F0A090] via-[#E89080] to-[#C96A5C]',
    description: 'Inspirée des soirées marrakchies, cette jupe portefeuille en satin capture la lumière. Noeud latéral ajustable.',
    features: ['Satin brillant', 'Noeud latéral', 'Ajustable', 'Lumineux'],
    tissu: 'Satin',
  },
  {
    id: 604,
    name: 'Jupe Évasée — Jardin Andalou',
    price: 64.90,
    color: 'Bleu Céleste',
    gradient: 'from-[#6B8FA3] via-[#8BAFC3] to-[#4A6D80]',
    gradient2: 'from-[#8BAFC3] via-[#6B8FA3] to-[#4A6D80]',
    description: 'Une jupe évasée qui évoque les patios andalous. Sa coupe corolle et son tissu jacquard apportent volume et raffinement.',
    features: ['Coupe corolle', 'Jacquard', 'Volume', 'Raffinement'],
    tissu: 'Jacquard',
  },
  {
    id: 605,
    name: 'Jupe Longue — Rivages du Nil',
    price: 69.90,
    color: 'Vert Émeraude',
    gradient: 'from-[#2E5A4C] via-[#3E6A5C] to-[#1E4A3C]',
    gradient2: 'from-[#3E6A5C] via-[#2E5A4C] to-[#1E4A3C]',
    description: 'Majestueuse jupe longue en jersey fluide. Sa fente latérale dévoile subtilement la cheville. Ceinture cordon doré.',
    features: ['Jersey fluide', 'Fente latérale', 'Ceinture dorée', 'Longue'],
    tissu: 'Jersey',
  },
  {
    id: 606,
    name: 'Jupe Crayon — Nuit du Caire',
    price: 44.90,
    color: 'Noir Intense',
    gradient: 'from-[#2D2D2D] via-[#3D3D3D] to-[#1A1A1A]',
    gradient2: 'from-[#4A4A4A] via-[#3A3A3A] to-[#1A1A1A]',
    description: 'L\'indémodable jupe crayon. En tissu extensible, elle épouse la silhouette avec élégance. Fente arrière pour une démarche libre.',
    features: ['Tissu extensible', 'Fente arrière', 'Près du corps', 'Indémodable'],
    tissu: 'Coton stretch',
  },
];

function JupeVisual({ gradient, gradient2 }: { gradient: string; gradient2: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative scale-90">
        {/* Taille */}
        <div className={`w-28 h-5 mx-auto bg-gradient-to-b ${gradient2} opacity-90 rounded-t-lg shadow-lg`}></div>
        {/* Corps de la jupe - forme évasée */}
        <div className={`w-28 h-16 mx-auto bg-gradient-to-b ${gradient} opacity-85 shadow-xl relative -mt-0.5`}>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0.5 h-12 bg-white/15"></div>
        </div>
        {/* Partie évasée */}
        <div className={`w-40 h-32 mx-auto bg-gradient-to-b ${gradient} opacity-80 rounded-b-2xl shadow-xl relative -mt-1`} style={{ clipPath: 'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)' }}>
        </div>
        {/* Ourlet */}
        <div className={`w-44 h-2 mx-auto bg-gradient-to-b ${gradient2} opacity-70 rounded-b-full -mt-1`}></div>
      </div>
    </div>
  );
}

export default function JupesPage({ onBack }: { onBack: () => void }) {
  const { addToCart } = useCart();
  const [selected, setSelected] = useState<Jupe | null>(null);
  const [addedItems, setAddedItems] = useState<Set<number>>(new Set());
  const [size, setSize] = useState('M');

  const handleAddToCart = (j: Jupe) => {
    addToCart({ id: j.id, name: `${j.name} - Taille ${size}`, price: j.price, image: '' });
    setAddedItems(prev => new Set(prev).add(j.id));
    setTimeout(() => { setAddedItems(prev => { const n = new Set(prev); n.delete(j.id); return n; }); }, 2000);
  };

  if (selected) {
    return (
      <div className="min-h-screen bg-beige-light">
        <ProductHeader onBack={() => setSelected(null)} title="Jupes" searchPlaceholder="Rechercher une jupe..." />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className={`rounded-3xl h-[500px] relative overflow-hidden brown-shadow-lg bg-gradient-to-br ${selected.gradient}`}>
              <JupeVisual gradient={selected.gradient} gradient2={selected.gradient2} />
              <div className="absolute top-4 left-4 bg-beige-light/80 backdrop-blur-sm text-brown-dark text-xs font-bold px-3 py-1.5 rounded-full">{selected.tissu}</div>
            </div>
            <div>
              <span className="text-gold text-sm tracking-[0.3em] uppercase">Jupe</span>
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
      <ProductHeader onBack={onBack} title="Jupes" searchPlaceholder="Rechercher une jupe..." />
      <div className="bg-gradient-to-r from-brown-dark via-brown to-brown-dark text-beige-light py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="text-gold text-sm tracking-[0.3em] uppercase">Prêt-à-porter</span>
          <h1 className="font-serif text-3xl md:text-5xl font-bold mt-2 mb-3">Jupes</h1>
          <p className="text-beige/60 max-w-xl mx-auto text-sm">6 modèles pour une allure féminine et élégante.</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {jupes.map((j, i) => (
            <div key={j.id} className="group bg-white rounded-2xl overflow-hidden brown-shadow hover:shadow-2xl hover:shadow-brown/15 transition-all duration-500 hover:-translate-y-2 cursor-pointer"
              onClick={() => setSelected(j)} style={{ animationDelay: `${i*0.1}s` }}>
              <div className={`h-72 sm:h-80 relative overflow-hidden bg-gradient-to-br ${j.gradient}`}>
                <JupeVisual gradient={j.gradient} gradient2={j.gradient2} />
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
