import { useCart } from '../context/CartContext';
import { useState } from 'react';
import ProductHeader from './ProductHeader';

interface Abaya {
  id: number;
  name: string;
  style: string;
  price: number;
  color: string;
  gradient: string;
  description: string;
  features: string[];
  kimonoName: string;
  kimonoDesc: string;
  kimonoGradient: string;
  tissu: string;
  imageUrl: string;
}

const abayas: Abaya[] = [
  {
    id: 101,
    name: 'Abaya Nid d\'Abeille — Édition Dune',
    style: 'Style Saharienne',
    price: 129.90,
    color: 'Beige Sable',
    gradient: 'from-[#D4C5B2] via-[#E8DCCF] to-[#C4B5A2]',
    imageUrl: 'https://images.unsplash.com/photo-1561442748-c50715dc32f6?w=600&h=800&fit=crop',
    description: 'Inspirée des dunes infinies du Sahara, cette abaya en tissu nid d\'abeille beige sable capture la lumière dorée du désert. Sa coupe ample et fluide offre une liberté de mouvement absolue. Les manches évasées et la broderie discrète au col rappellent l\'artisanat bédouin.',
    features: ['Tissu nid d\'abeille premium', 'Broderie or au col', 'Manches évasées', 'Coupe ample fluide'],
    kimonoName: 'Kimono Dune Doré',
    kimonoDesc: 'Léger et vaporeux, en mousseline beige doré',
    kimonoGradient: 'from-[#E8DCCF] via-[#D4C5B2] to-[#C9B896]',
    tissu: 'Nid d\'abeille',
  },
  {
    id: 102,
    name: 'Abaya Mousseline — Bijoux du Sultan',
    style: 'Style Ottoman',
    price: 149.90,
    color: 'Marron Kasha',
    gradient: 'from-[#8B5E3C] via-[#A0784C] to-[#6B4226]',
    imageUrl: 'https://images.unsplash.com/photo-1612981276585-6d8f0b8b1db2?w=600&h=800&fit=crop',
    description: 'Un hommage à la grandeur ottomane, cette abaya marron Kasha est confectionnée en mousseline de soie. Des incrustations dorées ornent les poignets et l\'ourlet, rappelant les bijoux des sultanes. La coupe droite structurée s\'évase subtilement pour une silhouette majestueuse.',
    features: ['Mousseline de soie', 'Incrustations dorées', 'Coupe droite structurée', 'Ourlet travaillé'],
    kimonoName: 'Kimono Sultane',
    kimonoDesc: 'En satin marron foncé aux reflets cuivrés',
    kimonoGradient: 'from-[#6B4226] via-[#5A3520] to-[#3E2210]',
    tissu: 'Mousseline de soie',
  },
  {
    id: 103,
    name: 'Abaya Crêpe — L\'Andalouse',
    style: 'Style Andalou',
    price: 159.90,
    color: 'Noir Intense',
    gradient: 'from-[#2D2D2D] via-[#3D3D3D] to-[#1A1A1A]',
    imageUrl: 'https://images.unsplash.com/photo-1581252169027-38c5b9c37093?w=600&h=800&fit=crop',
    description: 'L\'incarnation de l\'élégance andalouse. Cette abaya noire en crêpe de laine offre un tombé impeccable. Des volants discrets à l\'ourlet et aux manches dansent à chaque mouvement. Le col montant est rehaussé d\'une fine broderie argentée inspirée des azulejos.',
    features: ['Crêpe de laine noble', 'Volants discrets', 'Col montant brodé argent', 'Tombé impeccable'],
    kimonoName: 'Kimono Nuit Étoilée',
    kimonoDesc: 'En crêpe noir intense aux reflets argentés',
    kimonoGradient: 'from-[#1A1A1A] via-[#0D0D0D] to-[#050505]',
    tissu: 'Crêpe de laine',
  },
  {
    id: 104,
    name: 'Abaya Jersey — Fontaine Bleue',
    style: 'Style Méditerranéen',
    price: 134.90,
    color: 'Bleu Céleste',
    gradient: 'from-[#6B8FA3] via-[#8BAFC3] to-[#4A6D80]',
    imageUrl: 'https://images.unsplash.com/photo-1596443686814-7e3c98f0e75e?w=600&h=800&fit=crop',
    description: 'Fraîcheur et sérénité de la Méditerranée. Cette abaya en jersey noble bleu céleste épouse délicatement la silhouette sans la contraindre. Les emmanchures raglan offrent un confort optimal, tandis que la ceinture amovible permet de structurer la taille si désiré.',
    features: ['Jersey noble respirant', 'Emmanchures raglan', 'Ceinture amovible', 'Coupe semi-ajustée'],
    kimonoName: 'Kimono Vague',
    kimonoDesc: 'En jersey bleu profond, fluide comme l\'eau',
    kimonoGradient: 'from-[#4A6D80] via-[#3A5A6A] to-[#2A4858]',
    tissu: 'Jersey noble',
  },
  {
    id: 105,
    name: 'Abaya Lin — Oasis de Paix',
    style: 'Style Minimaliste',
    price: 144.90,
    color: 'Vert Kaki',
    gradient: 'from-[#6B705C] via-[#8B9070] to-[#4A4F3E]',
    imageUrl: 'https://images.unsplash.com/photo-1609505848912-b7c3f9b1e6a4?w=600&h=800&fit=crop',
    description: 'La simplicité élevée au rang d\'art. Cette abaya vert kaki en lin lavé respire l\'authenticité et le calme d\'une oasis. Sa coupe minimaliste droite est sublimée par des fentes latérales discrètes. Le tissu se patine avec le temps pour gagner en caractère.',
    features: ['Lin lavé premium', 'Coupe minimaliste droite', 'Fentes latérales', 'Patine naturelle'],
    kimonoName: 'Kimono Olive',
    kimonoDesc: 'En lin vert olive, brut et authentique',
    kimonoGradient: 'from-[#4A4F3E] via-[#3A3F2E] to-[#2A2F1E]',
    tissu: 'Lin lavé',
  },
];

export default function AbayaPage({ onBack }: { onBack: () => void }) {
  const { addToCart } = useCart();
  // Ouvrir le modele depuis la recherche
  const openModelId = localStorage.getItem('sadanea-open-model');
  const initialModel = openModelId ? abayas.find(a => a.id === Number(openModelId)) ?? null : null;
  localStorage.removeItem('sadanea-open-model');
  
  const [selectedAbaya, setSelectedAbaya] = useState<Abaya | null>(initialModel);
  const [addedItems, setAddedItems] = useState<Set<number>>(new Set());
  const [size, setSize] = useState('M');

  const handleAddToCart = (abaya: Abaya) => {
    addToCart({
      id: abaya.id,
      name: `${abaya.name} - Taille ${size}`,
      price: abaya.price,
      image: '',
    });
    setAddedItems(prev => new Set(prev).add(abaya.id));
    setTimeout(() => {
      setAddedItems(prev => {
        const next = new Set(prev);
        next.delete(abaya.id);
        return next;
      });
    }, 2000);
  };

  // ========== PAGE DÉTAIL ==========
  if (selectedAbaya) {
    return (
      <div className="min-h-screen bg-beige-light">
        <div className="bg-white shadow-sm sticky top-0 z-40">
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <button
              onClick={() => setSelectedAbaya(null)}
              className="flex items-center gap-2 text-brown-dark hover:text-brown transition-colors font-medium"
            >
              <i className="fas fa-arrow-left"></i>
              Retour aux abayas
            </button>
            <h1 style={{ fontFamily: "'Aref Ruqaa', serif" }}>
              <span className="text-xl text-brown-dark font-bold tracking-wider">
                <span className="text-gold">✦</span> Sadanea
              </span>
              <span className="block text-xs text-gold tracking-[0.3em] uppercase">Modesty</span>
            </h1>
            <div className="w-20"></div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Visuels */}
            <div className="space-y-6">
              {/* Abaya */}
              <div className="rounded-3xl h-[450px] relative overflow-hidden brown-shadow-lg bg-beige">
                <img
                  src={selectedAbaya.imageUrl}
                  alt={selectedAbaya.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.parentElement!.classList.add(`bg-gradient-to-br`, selectedAbaya.gradient);
                  }}
                />
                {/* Badge style */}
                <div className="absolute top-4 left-4 bg-beige-light/80 backdrop-blur-sm text-brown-dark text-xs font-bold px-3 py-1.5 rounded-full shadow">
                  {selectedAbaya.style}
                </div>
                <div className="absolute top-4 right-4 bg-gold/80 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">
                  {selectedAbaya.tissu}
                </div>
              </div>

              {/* Kimono */}
              <div className={`rounded-2xl h-40 bg-gradient-to-r ${selectedAbaya.kimonoGradient} brown-shadow flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 flex items-center justify-center gap-4">
                  <div className={`w-24 h-28 rounded-lg bg-gradient-to-b ${selectedAbaya.gradient} opacity-50 shadow-lg`}></div>
                  <div className="text-center">
                    <p className="text-white/90 font-serif font-bold text-lg">{selectedAbaya.kimonoName}</p>
                    <p className="text-white/60 text-sm">{selectedAbaya.kimonoDesc}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Infos */}
            <div>
              <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">{selectedAbaya.style}</span>
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-brown-dark mt-2 mb-2">
                {selectedAbaya.name}
              </h1>
              <div className="flex items-center gap-2 text-brown/60 text-sm mb-4">
                <span className="flex items-center gap-1">
                  <span className="w-4 h-4 rounded-full border border-brown/20" style={{ backgroundColor: selectedAbaya.color === 'Noir Intense' ? '#2D2D2D' : selectedAbaya.color === 'Bleu Céleste' ? '#6B8FA3' : selectedAbaya.color === 'Vert Kaki' ? '#6B705C' : selectedAbaya.color === 'Marron Kasha' ? '#8B5E3C' : '#D4C5B2' }}></span>
                  {selectedAbaya.color}
                </span>
                <span>•</span>
                <span>{selectedAbaya.tissu}</span>
              </div>



              <div className="text-3xl font-bold text-brown-dark mb-6">
                {selectedAbaya.price.toFixed(2)}€
              </div>

              <p className="text-brown/70 leading-relaxed mb-8">
                {selectedAbaya.description}
              </p>

              {/* Caractéristiques produit */}
              <div className="bg-white rounded-2xl p-5 mb-6 brown-shadow-sm">
                <h3 className="font-serif font-bold text-brown-dark mb-3">Caractéristiques</h3>
                <ul className="space-y-2">
                  {selectedAbaya.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-brown/70">
                      <i className="fas fa-check-circle text-gold text-xs"></i>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Taille */}
              <div className="mb-6">
                <h3 className="font-medium text-brown-dark mb-3">Taille</h3>
                <div className="flex gap-3">
                  {['S', 'M', 'L', 'XL', 'XXL'].map(s => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`w-12 h-12 rounded-xl font-medium transition-all duration-300 ${
                        size === s
                          ? 'bg-brown-dark text-beige-light shadow-lg shadow-brown/20'
                          : 'bg-white text-brown-dark border border-brown-light/20 hover:border-brown'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Ajouter panier */}
              <button
                onClick={() => handleAddToCart(selectedAbaya)}
                className={`w-full py-4 rounded-full font-medium transition-all duration-300 flex items-center justify-center gap-3 text-lg ${
                  addedItems.has(selectedAbaya.id)
                    ? 'bg-green-500 text-white'
                    : 'bg-brown-dark text-beige-light hover:bg-brown hover:shadow-xl hover:shadow-brown/20'
                }`}
              >
                {addedItems.has(selectedAbaya.id) ? (
                  <>
                    <i className="fas fa-check"></i>
                    Ajouté au panier !
                  </>
                ) : (
                  <>
                    <i className="fas fa-shopping-bag"></i>
                    Ajouter au panier — {selectedAbaya.price.toFixed(2)}€
                  </>
                )}
              </button>

              <p className="text-center text-brown/40 text-xs mt-4">
                <i className="fas fa-truck mr-1"></i>
                Livraison offerte dès 100€ • Retours gratuits sous 14 jours
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ========== GRILLE DES 5 ABAYAS ==========
  return (
    <div className="min-h-screen bg-beige-light">
      <ProductHeader onBack={onBack} title="Abayas Premium" searchPlaceholder="Rechercher une abaya..." />

      {/* Bannière */}
      <div className="bg-gradient-to-r from-brown-dark via-brown to-brown-dark text-beige-light py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-gold text-sm tracking-[0.3em] uppercase">Collection</span>
          <h1 className="font-serif text-3xl md:text-5xl font-bold mt-2 mb-3">
            Abayas Premium
          </h1>
          <p className="text-beige/60 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            5 modèles d'exception. Fabrication soignée, tissus premium.
          </p>
          <div className="flex items-center justify-center gap-4 mt-6">
            <span className="text-beige/40 text-xs flex items-center gap-1">
              <i className="fas fa-tshirt"></i> 5 styles uniques
            </span>
            <span className="text-beige/40 text-xs flex items-center gap-1">
              <i className="fas fa-hand-sparkles"></i> Artisanal
            </span>
          </div>
        </div>
      </div>

      {/* Grille produits */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {abayas.map((abaya, index) => (
            <div
              key={abaya.id}
              className="group bg-white rounded-2xl overflow-hidden brown-shadow hover:shadow-2xl hover:shadow-brown/15 transition-all duration-500 hover:-translate-y-2 cursor-pointer"
              onClick={() => setSelectedAbaya(abaya)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Aperçu */}
              <div className="h-72 sm:h-80 relative overflow-hidden bg-beige">
                <img
                  src={abaya.imageUrl}
                  alt={abaya.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.parentElement!.classList.add(`bg-gradient-to-br`, abaya.gradient);
                  }}
                />

                {/* Badges */}
                <div className="absolute top-3 left-3">
                  <span className="bg-beige-light/80 backdrop-blur-sm text-brown-dark text-[10px] font-bold px-2.5 py-1 rounded-full shadow">
                    {abaya.style}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <span className="bg-white/80 backdrop-blur-sm text-brown-dark text-[10px] font-bold px-2.5 py-1 rounded-full shadow">
                    {abaya.tissu}
                  </span>
                </div>

                {/* Bouton cœur */}
                <div className="absolute bottom-3 right-3 w-9 h-9 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center text-brown/40 hover:text-red-400 transition-colors text-sm shadow">
                  <i className="fas fa-heart"></i>
                </div>
              </div>

              {/* Infos */}
              <div className="p-5">
                <p className="text-gold text-[10px] tracking-[0.2em] uppercase font-medium mb-1">{abaya.style}</p>
                <h3 className="font-serif text-base font-bold text-brown-dark mb-1 group-hover:text-brown transition-colors leading-snug">
                  {abaya.name}
                </h3>
                <p className="text-xs text-brown/50 mb-1">
                  <i className="fas fa-tshirt text-gold/60 mr-1"></i>
                  {abaya.tissu}
                </p>


                {/* Utilisations */}
                <div className="flex flex-wrap gap-1 mb-3">
                  {abaya.features.slice(0, 2).map(f => (
                    <span key={f} className="text-[9px] bg-beige text-brown/60 px-2 py-0.5 rounded-full">
                      {f}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-brown-dark">{abaya.price.toFixed(2)}€</span>
                  <span className="text-brown-light group-hover:text-brown transition-colors text-sm font-medium flex items-center gap-1">
                    Voir
                    <i className="fas fa-arrow-right text-xs group-hover:translate-x-1 transition-transform"></i>
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
