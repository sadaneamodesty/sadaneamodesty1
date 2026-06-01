const values = [
  {
    icon: 'fa-truck-fast',
    title: 'Livraison Offerte',
    description: 'Dès 100€ d\'achat en France métropolitaine. Livraison rapide en 3-5 jours ouvrés.',
  },
  {
    icon: 'fa-medal',
    title: 'Tissus Premium',
    description: 'Nous sélectionnons les plus beaux tissus : nid d\'abeille, mousseline, jersey noble.',
  },
  {
    icon: 'fa-hand-sparkles',
    title: 'Fabrication Soignée',
    description: 'Fabrication soignée avec des matériaux de qualité.',
  },
];

export default function Values() {
  return (
    <section className="py-16 md:py-20 bg-beige relative overflow-hidden">
      {/* Decorative line top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {values.map((val, index) => (
            <div
              key={val.title}
              className="text-center group"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Icon */}
              <div className="relative inline-flex mb-6">
                <div className="w-20 h-20 bg-beige-light rounded-full flex items-center justify-center text-brown text-2xl group-hover:text-gold transition-colors duration-500 brown-shadow group-hover:scale-110 transition-transform relative z-10">
                  <i className={`fas ${val.icon}`}></i>
                </div>
                <div className="absolute inset-0 bg-gold/10 rounded-full blur-xl scale-150 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              <h3 className="font-serif text-xl font-bold text-brown-dark mb-3">
                {val.title}
              </h3>
              <p className="text-brown/60 leading-relaxed max-w-xs mx-auto">
                {val.description}
              </p>
              
              {/* Decorative dot */}
              <div className="mt-4 w-8 h-0.5 bg-gold/40 mx-auto group-hover:w-16 transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative line bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent"></div>
    </section>
  );
}
