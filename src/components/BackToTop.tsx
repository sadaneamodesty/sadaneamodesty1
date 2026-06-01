import { useState, useEffect } from 'react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-6 right-6 z-[150] w-12 h-12 bg-brown-dark text-beige-light rounded-full flex items-center justify-center shadow-lg hover:bg-brown hover:shadow-xl hover:-translate-y-1 transition-all duration-300 animate-fade-in-up group"
      aria-label="Retour en haut"
    >
      <i className="fas fa-chevron-up group-hover:-translate-y-0.5 transition-transform"></i>
      {/* Pulse ring */}
      <span className="absolute inset-0 rounded-full border-2 border-brown-dark animate-ping opacity-20"></span>
    </button>
  );
}
