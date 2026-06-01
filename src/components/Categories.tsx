const categories = [
  {
    id: 1,
    name: 'Abayas Premium',
    description: 'Des créations raffinées pour toutes les occasions',
    price: 'A partir de 68€',
    image: '/images/abaya-category.jpg',
    icon: 'fa-star',
  },
  {
    id: 2,
    name: 'Burkinis Élégance',
    description: 'Alliez confort et pudeur avec style',
    price: 'À partir de 49,90€',
    image: '/images/burkini-category.jpg',
    icon: 'fa-water',
  },
];

export default function Categories({ onNavigateToAbayas }: { onNavigateToAbayas?: () => void }) {
  return (
    <section id="categories" className="py-20 md:py-28 bg-beige-light relative">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-gold/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-brown/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="text-gold text-sm tracking-[0.3em] uppercase font-medium">Nos Collections</span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-brown-dark mt-3 mb-4">
            Catégories Phares
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-12 bg-gold/40"></div>
            <span className="text-gold">✦</span>
            <div className="h-px w-12 bg-gold/40"></div>
          </div>
        </div>

        {/* Category cards en 2 colonnes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-5xl mx-auto">
          {/* Carte Abayas */}
          <div
            onClick={onNavigateToAbayas}
            className="group relative overflow-hidden rounded-2xl brown-shadow-lg hover:shadow-2xl hover:shadow-brown/20 transition-all duration-500 hover:-translate-y-2 cursor-pointer animate-fade-in-up"
          >
            <div className="relative h-72 md:h-80 lg:h-96 overflow-hidden">
              <img
                src={categories[0].image}
                alt={categories[0].name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brown-dark/80 via-brown-dark/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
              <div className="absolute top-4 right-4 w-12 h-12 bg-beige-light/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gold shadow-lg transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                <i className="fas fa-star text-lg"></i>
              </div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h3 className="font-serif text-2xl font-bold mb-1 transform group-hover:translate-x-2 transition-transform duration-500">
                {categories[0].name}
              </h3>
              <p className="text-white/80 text-sm mb-3 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                {categories[0].description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-gold-light font-semibold text-sm">{categories[0].price}</span>
                <span className="inline-flex items-center gap-1 text-white/90 text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-500">
                  Découvrir
                  <i className="fas fa-arrow-right text-xs group-hover:translate-x-1 transition-transform"></i>
                </span>
              </div>
            </div>
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
              <div className="absolute inset-0 animate-shimmer"></div>
            </div>
          </div>

          {/* Carte Burkinis avec slogan intégré */}
          <div>
            {/* Slogan Élégance & Pudeur au bord de l'eau */}
            <div className="text-center mb-6 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <div className="flex items-center justify-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 bg-gold/50 rounded-full"></span>
                <div className="h-px w-10 bg-gradient-to-r from-transparent via-gold/40 to-transparent"></div>
                <span className="w-1.5 h-1.5 bg-gold/50 rounded-full"></span>
              </div>
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-brown-dark leading-tight">
                Élégance <span className="text-gold">&</span> Pudeur
              </h3>
              <p className="text-brown/50 font-serif italic text-sm md:text-base mt-1">
                au bord de l'eau
              </p>
              <div className="flex items-center justify-center gap-1 mt-2">
                <svg className="w-10 h-4 text-gold/25" viewBox="0 0 40 16" fill="none">
                  <path d="M0 8 Q5 3 10 8 Q15 13 20 8 Q25 3 30 8 Q35 13 40 8" stroke="currentColor" strokeWidth="0.8" fill="none"/>
                </svg>
                <span className="text-gold/30 text-xs">~</span>
                <svg className="w-10 h-4 text-gold/25" viewBox="0 0 40 16" fill="none">
                  <path d="M0 8 Q5 3 10 8 Q15 13 20 8 Q25 3 30 8 Q35 13 40 8" stroke="currentColor" strokeWidth="0.8" fill="none"/>
                </svg>
              </div>
            </div>

            {/* Carte Burkini */}
            <div className="group relative overflow-hidden rounded-2xl brown-shadow-lg hover:shadow-2xl hover:shadow-brown/20 transition-all duration-500 hover:-translate-y-2 cursor-pointer animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
              <div className="relative h-72 md:h-80 lg:h-96 overflow-hidden">
                <img
                  src={categories[1].image}
                  alt={categories[1].name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brown-dark/80 via-brown-dark/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500"></div>
                <div className="absolute top-4 right-4 w-12 h-12 bg-beige-light/90 backdrop-blur-sm rounded-full flex items-center justify-center text-gold shadow-lg transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                  <i className="fas fa-water text-lg"></i>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="font-serif text-2xl font-bold mb-1 transform group-hover:translate-x-2 transition-transform duration-500">
                  {categories[1].name}
                </h3>
                <p className="text-white/80 text-sm mb-3 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                  {categories[1].description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-gold-light font-semibold text-sm">{categories[1].price}</span>
                  <span className="inline-flex items-center gap-1 text-white/90 text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-500">
                    Découvrir
                    <i className="fas fa-arrow-right text-xs group-hover:translate-x-1 transition-transform"></i>
                  </span>
                </div>
              </div>
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 animate-shimmer"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
