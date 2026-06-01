import { useCart } from '../context/CartContext';
import { useState } from 'react';
import ProductHeader from './ProductHeader';

interface Kimono {
  id: number;
  name: string;
  style: string;
  price: number;
  color: string;
  gradient: string;
  gradient2: string;
  description: string;
  features: string[];
  tissu: string;
}

const kimonos: Kimono[] = [
  {
    id: 301,
    name: 'Kimono Dune Dore',
    style: 'Style Saharien',
    price: 49.90,
    color: 'Beige Dore',
    gradient: 'from-[#E8DCCF] via-[#D4C5B2] to-[#C9B896]',
    gradient2: 'from-[#F0E8D8] via-[#E8DCC0] to-[#D4C5A0]',
    description: 'Leger et vaporeux, ce kimono beige dore est le compagnon ideal de votre abaya. Sa mousseline fluide capture la lumiere du desert pour un effet aérien sublime.',
    features: ['Mousseline legere', 'Fluide', 'Manches larges', 'Non doublé'],
    tissu: 'Mousseline',
  },
  {
    id: 302,
    name: 'Kimono Sultane',
    style: 'Style Ottoman',
    price: 59.90,
    color: 'Marron Fonce',
    gradient: 'from-[#6B4226] via-[#5A3520] to-[#3E2210]',
    gradient2: 'from-[#8B5E3C] via-[#7B4E2C] to-[#5B3E1C]',
    description: 'Majestueux kimono en satin marron aux reflets cuivres. Ses broderies dorees aux manches rappellent les palais ottomans. Parfait pour les occasions speciales.',
    features: ['Satin brode', 'Reflets cuivres', 'Broderies dorees', 'Occasions'],
    tissu: 'Satin',
  },
  {
    id: 303,
    name: 'Kimono Nuit Étoilee',
    style: 'Style Andalou',
    price: 54.90,
    color: 'Noir Intense',
    gradient: 'from-[#1A1A1A] via-[#0D0D0D] to-[#050505]',
    gradient2: 'from-[#3A3A3A] via-[#2A2A2A] to-[#1A1A1A]',
    description: 'En crepe noir intense aux reflets argentes, ce kimono evoque les nuits andalouses. Sa coupe droite structuree apporte une elegance sobre et intemporelle.',
    features: ['Crepe noir', 'Reflets argentes', 'Coupe droite', 'Intemporel'],
    tissu: 'Crepe',
  },
  {
    id: 304,
    name: 'Kimono Vague',
    style: 'Style Mediterraneen',
    price: 44.90,
    color: 'Bleu Profond',
    gradient: 'from-[#4A6D80] via-[#3A5A6A] to-[#2A4858]',
    gradient2: 'from-[#6B8FA3] via-[#5B7F93] to-[#4B6F83]',
    description: 'Fluide comme l\'eau, ce kimono en jersey bleu profond evoque les vagues mediterraneennes. Ultra confortable, il se porte aussi bien a la plage qu\'en ville.',
    features: ['Jersey fluide', 'Ultra confort', 'Plage & ville', 'Polyvalent'],
    tissu: 'Jersey',
  },
  {
    id: 305,
    name: 'Kimono Olive',
    style: 'Style Minimaliste',
    price: 49.90,
    color: 'Vert Olive',
    gradient: 'from-[#4A4F3E] via-[#3A3F2E] to-[#2A2F1E]',
    gradient2: 'from-[#6B705C] via-[#5B604C] to-[#4B503C]',
    description: 'En lin vert olive, brut et authentique. Ce kimono se patine avec le temps pour gagner en caractere. L\'essence du minimalisme au naturel.',
    features: ['Lin lave', 'Patine naturelle', 'Authentique', 'Minimaliste'],
    tissu: 'Lin',
  },
  {
    id: 306,
    name: 'Kimono Rose des Sables',
    style: 'Style Oriental',
    price: 54.90,
    color: 'Rose Poudre',
    gradient: 'from-[#D4A0A0] via-[#C89090] to-[#B88080]',
    gradient2: 'from-[#E8C0C0] via-[#D8B0B0] to-[#C8A0A0]',
    description: 'Delicat et romantique, ce kimono rose des sables en mousseline apporte une touche de douceur a votre tenue. Ses reflets changeants capturent la lumiere du coucher de soleil.',
    features: ['Mousseline douce', 'Reflets changeants', 'Romantique', 'Coucher de soleil'],
    tissu: 'Mousseline',
  },
];

function KimonoVisual({ gradient, gradient2 }: { gradient: string; gradient2: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative scale-90">
        {/* Corps du kimono */}
        <div className={`w-40 h-56 mx-auto bg-gradient-to-b ${gradient} opacity-90 rounded-t-[50px] rounded-b-2xl shadow-2xl relative`}>
          {/* Col en V */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-12 h-16 border-2 border-white/30 rounded-b-full border-t-0"></div>
          {/* Ligne de taille - obi */}
          <div className="absolute top-24 left-1/2 -translate-x-1/2 w-28 h-4 bg-white/30 rounded-full"></div>
          {/* Bas du kimono */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-36 h-0.5 bg-white/30"></div>
        </div>
        {/* Manches larges */}
        <div className={`absolute top-3 -left-8 w-12 h-44 bg-gradient-to-b ${gradient2} opacity-80 rounded-l-2xl -rotate-12 shadow-lg`}></div>
        <div className={`absolute top-3 -right-8 w-12 h-44 bg-gradient-to-b ${gradient2} opacity-80 rounded-r-2xl rotate-12 shadow-lg`}></div>
        {/* Bordure decorative */}
        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-44 h-2 bg-white/20 rounded-full"></div>
      </div>
    </div>
  );
}

export default function KimonoPage({ onBack }: { onBack: () => void }) {
  const { addToCart } = useCart();
  const openModelId = localStorage.getItem('sadanea-open-model');
  const initK = openModelId ? kimonos.find(k => k.id === Number(openModelId)) ?? null : null;
  localStorage.removeItem('sadanea-open-model');
  const [selectedKimono, setSelectedKimono] = useState<Kimono | null>(initK);
  const [addedItems, setAddedItems] = useState<Set<number>>(new Set());
  const [size, setSize] = useState('Taille Unique');

  const handleAddToCart = (kimono: Kimono) => {
    addToCart({ id: kimono.id, name: `${kimono.name} - ${size}`, price: kimono.price, image: '' });
    setAddedItems(prev => new Set(prev).add(kimono.id));
    setTimeout(() => { setAddedItems(prev => { const n = new Set(prev); n.delete(kimono.id); return n; }); }, 2000);
  };

  if (selectedKimono) {
    return (
      <div className="min-h-screen bg-beige-light">
        <ProductHeader onBack={() => setSelectedKimono(null)} title="Kimonos Elegance" searchPlaceholder="Rechercher un kimono..." />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className={`rounded-3xl h-[500px] relative overflow-hidden brown-shadow-lg bg-gradient-to-br ${selectedKimono.gradient}`}>
              <KimonoVisual gradient={selectedKimono.gradient} gradient2={selectedKimono.gradient2} />
              <div className="absolute top-4 left-4 bg-beige-light/80 backdrop-blur-sm text-brown-dark text-xs font-bold px-3 py-1.5 rounded-full shadow">{selectedKimono.style}</div>
              <div className="absolute top-4 right-4 bg-gold/80 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">{selectedKimono.tissu}</div>
            </div>
            <div>
              <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">{selectedKimono.style}</span>
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-brown-dark mt-2 mb-2">{selectedKimono.name}</h1>
              <p className="text-brown/60 text-sm mb-4">{selectedKimono.color} • {selectedKimono.tissu}</p>
              <div className="text-3xl font-bold text-brown-dark mb-6">{selectedKimono.price.toFixed(2)}€</div>
              <p className="text-brown/70 leading-relaxed mb-8">{selectedKimono.description}</p>
              <div className="bg-white rounded-2xl p-5 mb-6 brown-shadow-sm">
                <h3 className="font-serif font-bold text-brown-dark mb-3">Caracteristiques</h3>
                <ul className="space-y-2">
                  {selectedKimono.features.map(f => (<li key={f} className="flex items-center gap-2 text-sm text-brown/70"><i className="fas fa-check-circle text-gold text-xs"></i>{f}</li>))}
                </ul>
              </div>
              <div className="mb-6"><h3 className="font-medium text-brown-dark mb-3">Taille</h3>
                <div className="flex gap-3">
                  <span className="bg-brown-dark text-beige-light px-4 py-3 rounded-xl text-sm font-medium">Taille Unique</span>
                </div>
              </div>
              <button onClick={() => handleAddToCart(selectedKimono)} className={`w-full py-4 rounded-full font-medium transition-all flex items-center justify-center gap-3 text-lg ${addedItems.has(selectedKimono.id)?'bg-green-500 text-white':'bg-brown-dark text-beige-light hover:bg-brown hover:shadow-xl'}`}>
                {addedItems.has(selectedKimono.id)?(<><i className="fas fa-check"></i>Ajoute au panier !</>):(<><i className="fas fa-shopping-bag"></i>Ajouter au panier — {selectedKimono.price.toFixed(2)}€</>)}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-beige-light">
      <ProductHeader onBack={onBack} title="Kimonos Elegance" searchPlaceholder="Rechercher un kimono..." />
      <div className="bg-gradient-to-r from-brown-dark via-brown to-brown-dark text-beige-light py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="text-gold text-sm tracking-[0.3em] uppercase">Collection</span>
          <h1 className="font-serif text-3xl md:text-5xl font-bold mt-2 mb-3">Kimonos Elegance</h1>
          <p className="text-beige/60 max-w-xl mx-auto text-sm">6 kimonos d'exception. L'accessoire parfait pour sublimer votre abaya.</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {kimonos.map((k, i) => (
            <div key={k.id} className="group bg-white rounded-2xl overflow-hidden brown-shadow hover:shadow-2xl hover:shadow-brown/15 transition-all duration-500 hover:-translate-y-2 cursor-pointer"
              onClick={() => setSelectedKimono(k)} style={{ animationDelay: `${i*0.1}s` }}>
              <div className={`h-72 sm:h-80 relative overflow-hidden bg-gradient-to-br ${k.gradient}`}>
                <KimonoVisual gradient={k.gradient} gradient2={k.gradient2} />
                <div className="absolute top-3 left-3"><span className="bg-beige-light/80 backdrop-blur-sm text-brown-dark text-[10px] font-bold px-2.5 py-1 rounded-full shadow">{k.style}</span></div>
                <div className="absolute top-3 right-3"><span className="bg-white/80 backdrop-blur-sm text-brown-dark text-[10px] font-bold px-2.5 py-1 rounded-full shadow">{k.tissu}</span></div>
              </div>
              <div className="p-5">
                <p className="text-gold text-[10px] tracking-[0.2em] uppercase font-medium mb-1">{k.style}</p>
                <h3 className="font-serif text-base font-bold text-brown-dark mb-1 group-hover:text-brown transition-colors leading-snug">{k.name}</h3>
                <p className="text-xs text-brown/50 mb-1"><i className="fas fa-tshirt text-gold/60 mr-1"></i>{k.tissu}</p>
                <div className="flex flex-wrap gap-1 mb-3">
                  {k.features.slice(0,2).map(f => (<span key={f} className="text-[9px] bg-beige text-brown/60 px-2 py-0.5 rounded-full">{f}</span>))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-brown-dark">{k.price.toFixed(2)}€</span>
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
