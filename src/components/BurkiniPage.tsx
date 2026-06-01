import { useCart } from '../context/CartContext';
import { useState } from 'react';
import ProductHeader from './ProductHeader';

interface Burkini {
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
  imageUrl: string;
}

const burkinis: Burkini[] = [
  {
    id: 201,
    name: 'Burkini Floral — Jardin d\'Orient',
    style: 'Style Oriental',
    price: 79.90,
    color: 'Marron Dore',
    gradient: 'from-[#8B5E3C] via-[#A0784C] to-[#6B4226]',
    gradient2: 'from-[#C9A87C] via-[#D4B896] to-[#B8986C]',
    description: 'Inspire des jardins orientaux, ce burkini marron dore aux motifs floraux allie elegance et confort. Son tissu lycra respirant offre une liberte de mouvement totale.',
    features: ['Lycra respirant', 'Capuche integree', 'Motifs floraux', 'Coutures plates'],
    tissu: 'Lycra premium',
    imageUrl: 'https://images.pexels.com/photos/6622212/pexels-photo-6622212.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 202,
    name: 'Burkini Turquoise — Lagoon',
    style: 'Style Tropical',
    price: 69.90,
    color: 'Turquoise',
    gradient: 'from-[#48B5A0] via-[#5EC8B0] to-[#3A9D8A]',
    gradient2: 'from-[#7DD4C4] via-[#8DDDCC] to-[#6CC4B4]',
    description: 'Evadez-vous avec ce burkini turquoise aux reflets lagunaires. Son elastanne seche rapidement et resiste au chlore. La coupe deux pieces permet un ajustement parfait.',
    features: ['Elastanne rapide', 'Resistant chlore/sel', 'Deux pieces', 'Taille ajustable'],
    tissu: 'Elastanne',
    imageUrl: 'https://images.pexels.com/photos/6622214/pexels-photo-6622214.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 203,
    name: 'Burkini Corail — Medina',
    style: 'Style Andalou',
    price: 89.90,
    color: 'Corail',
    gradient: 'from-[#E07B6C] via-[#E89080] to-[#C96A5C]',
    gradient2: 'from-[#F0A090] via-[#F0B0A0] to-[#E09080]',
    description: 'Couleur chaude et ensoleillee, ce burkini corail evoque les medinas. Son tissu doux offre un confort inegale. Manches longues et pantalon large.',
    features: ['Tissu doux', 'Manches longues', 'Pantalon large', 'Protection UV'],
    tissu: 'Polyamide',
    imageUrl: 'https://images.pexels.com/photos/6622216/pexels-photo-6622216.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 204,
    name: 'Burkini Noir — Perle Noire',
    style: 'Style Classique',
    price: 74.90,
    color: 'Noir',
    gradient: 'from-[#2D2D2D] via-[#3D3D3D] to-[#1A1A1A]',
    gradient2: 'from-[#4A4A4A] via-[#5A5A5A] to-[#3A3A3A]',
    description: 'L\'indispensable burkini noir. Sobre et elegant, il convient a toutes les morphologies. Coupe une piece avec jupe integree. Tissu opaque pour une pudeur absolue.',
    features: ['Tissu opaque', 'Jupe integree', 'Une piece', 'Toutes morphologies'],
    tissu: 'Lycra opaque',
    imageUrl: 'https://images.pexels.com/photos/6622218/pexels-photo-6622218.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 205,
    name: 'Burkini Blanc — Nacre',
    style: 'Style Minimaliste',
    price: 84.90,
    color: 'Blanc Nacre',
    gradient: 'from-[#F0E8D8] via-[#F5EDE0] to-[#E8DCC8]',
    gradient2: 'from-[#F8F0E8] via-[#FAF5ED] to-[#F0E8D8]',
    description: 'Lumineux et pur, ce burkini blanc nacre evoque la beaute des perles. Tissu anti-transparent. Emmanchures ergonomiques pour faciliter la nage.',
    features: ['Anti-transparent', 'Emmanchures ergonomiques', 'Nage facilitee', 'Ultra leger'],
    tissu: 'Microfibre',
    imageUrl: 'https://images.pexels.com/photos/6622190/pexels-photo-6622190.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

// Silhouette burkini en CSS
function BurkiniVisual({ gradient, gradient2 }: { gradient: string; gradient2: string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative scale-90">
        <div className={`w-16 h-16 mx-auto rounded-full bg-white/30 shadow-lg`}></div>
        <div className={`w-36 h-28 mx-auto bg-white/25 rounded-t-[60px] rounded-b-lg shadow-xl relative -mt-2`}>
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-10 h-12 border-2 border-white/30 rounded-b-full border-t-0"></div>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-16 h-0.5 bg-white/35"></div>
        </div>
        <div className={`w-32 h-36 mx-auto bg-white/20 rounded-t-lg rounded-b-2xl shadow-lg relative -mt-1`}>
          <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-white/20"></div>
        </div>
        <div className={`absolute top-[72px] -left-5 w-6 h-32 bg-white/20 rounded-l-xl -rotate-6`}></div>
        <div className={`absolute top-[72px] -right-5 w-6 h-32 bg-white/20 rounded-r-xl rotate-6`}></div>
      </div>
    </div>
  );
}

export default function BurkiniPage({ onBack }: { onBack: () => void }) {
  const { addToCart } = useCart();
  const openModelId = localStorage.getItem('sadanea-open-model');
  const initB = openModelId ? burkinis.find(b => b.id === Number(openModelId)) ?? null : null;
  localStorage.removeItem('sadanea-open-model');
  const [selectedBurkini, setSelectedBurkini] = useState<Burkini | null>(initB);
  const [addedItems, setAddedItems] = useState<Set<number>>(new Set());
  const [size, setSize] = useState('M');

  const handleAddToCart = (burkini: Burkini) => {
    addToCart({ id: burkini.id, name: `${burkini.name} - Taille ${size}`, price: burkini.price, image: '' });
    setAddedItems(prev => new Set(prev).add(burkini.id));
    setTimeout(() => { setAddedItems(prev => { const n = new Set(prev); n.delete(burkini.id); return n; }); }, 2000);
  };

  if (selectedBurkini) {
    return (
      <div className="min-h-screen bg-beige-light">
        <ProductHeader onBack={() => setSelectedBurkini(null)} title="Burkinis Elegance" searchPlaceholder="Rechercher un burkini..." />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className={`rounded-3xl h-[500px] relative overflow-hidden brown-shadow-lg bg-gradient-to-br ${selectedBurkini.gradient}`}>
              <img src={selectedBurkini.imageUrl} alt={selectedBurkini.name} className="w-full h-full object-cover"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
              {(!selectedBurkini.imageUrl || selectedBurkini.imageUrl.includes('pexels')) && <BurkiniVisual gradient={selectedBurkini.gradient} gradient2={selectedBurkini.gradient2} />}
              <div className="absolute top-4 left-4 bg-beige-light/80 backdrop-blur-sm text-brown-dark text-xs font-bold px-3 py-1.5 rounded-full shadow">{selectedBurkini.style}</div>
              <div className="absolute top-4 right-4 bg-gold/80 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">{selectedBurkini.tissu}</div>
            </div>
            <div>
              <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">{selectedBurkini.style}</span>
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-brown-dark mt-2 mb-2">{selectedBurkini.name}</h1>
              <p className="text-brown/60 text-sm mb-4">{selectedBurkini.color} • {selectedBurkini.tissu}</p>
              <div className="text-3xl font-bold text-brown-dark mb-6">{selectedBurkini.price.toFixed(2)}€</div>
              <p className="text-brown/70 leading-relaxed mb-8">{selectedBurkini.description}</p>
              <div className="bg-white rounded-2xl p-5 mb-6 brown-shadow-sm">
                <h3 className="font-serif font-bold text-brown-dark mb-3">Caracteristiques</h3>
                <ul className="space-y-2">
                  {selectedBurkini.features.map(f => (<li key={f} className="flex items-center gap-2 text-sm text-brown/70"><i className="fas fa-check-circle text-gold text-xs"></i>{f}</li>))}
                </ul>
              </div>
              <div className="mb-6"><h3 className="font-medium text-brown-dark mb-3">Taille</h3>
                <div className="flex gap-3">{['S','M','L','XL','XXL'].map(s => (
                  <button key={s} onClick={() => setSize(s)} className={`w-12 h-12 rounded-xl font-medium transition-all ${size===s?'bg-brown-dark text-beige-light shadow-lg':'bg-white text-brown-dark border border-brown-light/20 hover:border-brown'}`}>{s}</button>
                ))}</div>
              </div>
              <button onClick={() => handleAddToCart(selectedBurkini)} className={`w-full py-4 rounded-full font-medium transition-all flex items-center justify-center gap-3 text-lg ${addedItems.has(selectedBurkini.id)?'bg-green-500 text-white':'bg-brown-dark text-beige-light hover:bg-brown hover:shadow-xl'}`}>
                {addedItems.has(selectedBurkini.id)?(<><i className="fas fa-check"></i>Ajoute au panier !</>):(<><i className="fas fa-shopping-bag"></i>Ajouter au panier — {selectedBurkini.price.toFixed(2)}€</>)}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-beige-light">
      <ProductHeader onBack={onBack} title="Burkinis Elegance" searchPlaceholder="Rechercher un burkini..." />
      <div className="bg-gradient-to-r from-brown-dark via-brown to-brown-dark text-beige-light py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="text-gold text-sm tracking-[0.3em] uppercase">Collection</span>
          <h1 className="font-serif text-3xl md:text-5xl font-bold mt-2 mb-3">Burkinis Elegance</h1>
          <p className="text-beige/60 max-w-xl mx-auto text-sm">5 modeles d'exception. Alliez confort, pudeur et style au bord de l'eau.</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {burkinis.map((b, i) => (
            <div key={b.id} className="group bg-white rounded-2xl overflow-hidden brown-shadow hover:shadow-2xl hover:shadow-brown/15 transition-all duration-500 hover:-translate-y-2 cursor-pointer"
              onClick={() => setSelectedBurkini(b)} style={{ animationDelay: `${i*0.1}s` }}>
              <div className={`h-72 sm:h-80 relative overflow-hidden bg-gradient-to-br ${b.gradient}`}>
                <img src={b.imageUrl} alt={b.name} className="w-full h-full object-cover"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                <BurkiniVisual gradient={b.gradient} gradient2={b.gradient2} />
                <div className="absolute top-3 left-3"><span className="bg-beige-light/80 backdrop-blur-sm text-brown-dark text-[10px] font-bold px-2.5 py-1 rounded-full shadow">{b.style}</span></div>
                <div className="absolute top-3 right-3"><span className="bg-white/80 backdrop-blur-sm text-brown-dark text-[10px] font-bold px-2.5 py-1 rounded-full shadow">{b.tissu}</span></div>
              </div>
              <div className="p-5">
                <p className="text-gold text-[10px] tracking-[0.2em] uppercase font-medium mb-1">{b.style}</p>
                <h3 className="font-serif text-base font-bold text-brown-dark mb-1 group-hover:text-brown transition-colors leading-snug">{b.name}</h3>
                <p className="text-xs text-brown/50 mb-1"><i className="fas fa-tshirt text-gold/60 mr-1"></i>{b.tissu}</p>
                <div className="flex flex-wrap gap-1 mb-3">
                  {b.features.slice(0,2).map(f => (<span key={f} className="text-[9px] bg-beige text-brown/60 px-2 py-0.5 rounded-full">{f}</span>))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-brown-dark">{b.price.toFixed(2)}€</span>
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
