import { useCart } from '../context/CartContext';
import { useState } from 'react';

const products = [
  {
    id: 1,
    name: 'Abaya Nid d\'Abeille Beige',
    price: 129.90,
    originalPrice: 159.90,
    image: '/images/product-abaya-nid-abeille.jpg',
    badge: 'Nouveauté',
    badgeColor: 'bg-gold',
    badgeText: 'text-white',
  },
  {
    id: 2,
    name: 'Burkini Floral Marron Doré',
    price: 79.90,
    originalPrice: 99.90,
    image: '/images/product-burkini-floral.jpg',
    badge: '-20%',
    badgeColor: 'bg-red-400',
    badgeText: 'text-white',
  },
  {
    id: 3,
    name: 'Abaya de Plage Couleur Sable',
    price: 149.90,
    image: '/images/product-abaya-sable.jpg',
    badge: 'Best Seller',
    badgeColor: 'bg-brown-dark',
    badgeText: 'text-beige',
  },
  {
    id: 4,
    name: 'Burkini Deux Pièces Turquoise',
    price: 69.90,
    image: '/images/product-burkini-turquoise.jpg',
    badge: 'Nouveauté',
    badgeColor: 'bg-gold',
    badgeText: 'text-white',
  },
];

export default function FeaturedProducts() {
  const { addToCart } = useCart();
  const [addedItems, setAddedItems] = useState<Set<number>>(new Set());

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      originalPrice: product.originalPrice,
    });
    setAddedItems(prev => new Set(prev).add(product.id));
    setTimeout(() => {
      setAddedItems(prev => {
        const next = new Set(prev);
        next.delete(product.id);
        return next;
      });
    }, 2000);
  };

  return (
    <section id="produits-vedettes" className="py-20 md:py-28 bg-beige relative">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 25px 25px, #6B4226 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">Sélection</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-brown-dark mt-3 mb-4">
            Produits Vedettes
          </h2>
          <p className="text-brown/60 max-w-lg mx-auto">
            Découvrez nos pièces les plus désirées, alliant élégance intemporelle et confort absolu.
          </p>
          <div className="flex items-center justify-center gap-4 mt-4">
            <div className="h-px w-12 bg-gold/40"></div>
            <span className="text-gold">✦</span>
            <div className="h-px w-12 bg-gold/40"></div>
          </div>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <div
              key={product.id}
              className="group bg-white rounded-2xl overflow-hidden brown-shadow hover:shadow-2xl hover:shadow-brown/15 transition-all duration-500 hover:-translate-y-2"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image container */}
              <div className="relative h-72 sm:h-80 overflow-hidden bg-beige">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Badge */}
                <div className={`absolute top-3 left-3 ${product.badgeColor} ${product.badgeText} text-xs font-bold px-3 py-1.5 rounded-full tracking-wider shadow-lg`}>
                  {product.badge}
                </div>

                {/* Quick actions overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-4">
                  <div className="flex gap-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-brown-dark hover:bg-white hover:text-brown transition-all shadow-lg">
                      <i className="fas fa-heart text-sm"></i>
                    </button>
                    <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-brown-dark hover:bg-white hover:text-brown transition-all shadow-lg">
                      <i className="fas fa-eye text-sm"></i>
                    </button>
                  </div>
                </div>

                {/* Sizes quick view */}
                <div className="absolute bottom-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                  {['S', 'M', 'L', 'XL'].map(size => (
                    <span key={size} className="bg-white/90 backdrop-blur-sm text-brown-dark text-[10px] font-bold px-2 py-1 rounded-md shadow">
                      {size}
                    </span>
                  ))}
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="font-serif text-lg font-bold text-brown-dark mb-2 line-clamp-2 group-hover:text-brown transition-colors">
                  {product.name}
                </h3>
                


                {/* Price */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xl font-bold text-brown-dark">{product.price.toFixed(2)}€</span>
                  {product.originalPrice && (
                    <span className="text-sm text-brown/40 line-through">{product.originalPrice.toFixed(2)}€</span>
                  )}
                </div>

                {/* Add to cart button */}
                <button
                  onClick={() => handleAddToCart(product)}
                  className={`w-full py-3 rounded-full font-medium text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
                    addedItems.has(product.id)
                      ? 'bg-green-500 text-white'
                      : 'bg-brown-dark text-beige-light hover:bg-brown hover:shadow-lg hover:shadow-brown/20'
                  }`}
                >
                  {addedItems.has(product.id) ? (
                    <>
                      <i className="fas fa-check"></i>
                      Ajouté !
                    </>
                  ) : (
                    <>
                      <i className="fas fa-shopping-bag text-xs"></i>
                      Ajouter au panier
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>


      </div>
    </section>
  );
}
