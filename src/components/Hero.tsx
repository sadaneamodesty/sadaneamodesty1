import { useEffect, useState } from 'react';

export default function Hero() {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setOffsetY(window.scrollY * 0.4);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-28">
      {/* Background image with parallax */}
      <div
        className="absolute inset-0 w-full h-[120%] -top-[10%] bg-cover bg-center"
        style={{
          backgroundImage: 'url(/images/hero-beach.jpg)',
          transform: `translateY(${offsetY}px)`,
        }}
      ></div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-beige/70 via-beige/60 to-beige-light/95"></div>



      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-beige-light/80 backdrop-blur-sm gold-border rounded-full px-5 py-2 mb-8 animate-fade-in-up">
            <span className="w-2 h-2 bg-gold rounded-full animate-pulse"></span>
            <span className="text-brown text-sm tracking-wider">Nouvelle Collection Été 2027</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-brown-dark leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Découvrez notre
            <br />
            <span className="text-gold italic">collection d'été</span>
          </h1>

          <p className="text-lg sm:text-xl text-brown/80 mb-8 max-w-2xl leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            Découvrez notre nouvelle collection d'abayas confectionnées avec des tissus premium. L'alliance parfaite entre raffinement, pudeur et modernité.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
              <a
                href="#produits-vedettes"
                className="group inline-flex w-full sm:w-fit items-center justify-center gap-2 rounded-full bg-brown-dark px-6 sm:px-8 py-4 text-center font-medium tracking-wide text-beige-light transition-all duration-300 hover:-translate-y-1 hover:bg-brown hover:shadow-xl hover:shadow-brown/30 whitespace-nowrap"
              >
              Explorer la Collection
              <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
            </a>

          </div>


        </div>
      </div>

      {/* Wave at bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <svg
          viewBox="0 0 1440 200"
          className="w-full h-auto"
          preserveAspectRatio="none"
        >
          <path
            fill="#FFF8F0"
            d="M0,128L48,117.3C96,107,192,85,288,90.7C384,96,480,128,576,138.7C672,149,768,139,864,122.7C960,107,1056,85,1152,90.7C1248,96,1344,128,1392,144L1440,160L1440,200L1392,200C1344,200,1248,200,1152,200C1056,200,960,200,864,200C768,200,672,200,576,200C480,200,384,200,288,200C192,200,96,200,48,200L0,200Z"
          ></path>
        </svg>
      </div>
    </section>
  );
}
