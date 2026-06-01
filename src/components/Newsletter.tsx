import { useState } from 'react';
import { addClient } from '../services/clientDatabase';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      addClient({ email, source: 'newsletter', date: new Date().toISOString() });
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <section className="py-20 md:py-28 bg-brown-dark relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0L40 20L20 40L0 20z' fill='%23D4A853'/%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px',
        }}
      ></div>

      {/* Corner decorations */}
      <div className="absolute top-10 left-10 text-gold/10 text-8xl">
        <i className="fas fa-envelope"></i>
      </div>
      <div className="absolute bottom-10 right-10 text-gold/10 text-7xl">
        <i className="fas fa-paper-plane"></i>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gold/20 rounded-full mb-8">
          <i className="fas fa-gift text-2xl text-gold"></i>
        </div>

        <h2 className="font-serif text-3xl md:text-4xl font-bold text-beige-light mb-4">
          Inscrivez-vous pour recevoir nos offres exclusives
        </h2>
        <p className="text-beige/70 mb-8 max-w-lg mx-auto leading-relaxed">
          Rejoignez notre communauté et recevez en avant-première nos nouvelles collections, offres spéciales et invitations privées.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <div className="relative flex-1">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Votre adresse email"
              required
              className="w-full bg-beige-light/10 border border-beige/20 rounded-full px-5 py-3.5 text-beige-light placeholder-beige/40 focus:outline-none focus:border-gold transition-all text-sm"
            />
            <i className="fas fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-beige/30 text-sm"></i>
          </div>
          <button
            type="submit"
            className="bg-gold text-white px-8 py-3.5 rounded-full font-medium hover:bg-gold/90 transition-all duration-300 hover:shadow-lg hover:shadow-gold/20 whitespace-nowrap text-sm"
          >
            <i className="fas fa-paper-plane mr-2"></i>
            Je m'inscris
          </button>
        </form>

        {subscribed && (
          <div className="mt-6 text-green-400 animate-fade-in-up flex items-center justify-center gap-2">
            <i className="fas fa-check-circle"></i>
            Merci ! Votre inscription a été confirmée.
          </div>
        )}

        <p className="text-beige/40 text-xs mt-6">
          <i className="fas fa-lock mr-1"></i>
          Nous respectons votre vie privée. Désabonnement possible à tout moment.
        </p>


      </div>
    </section>
  );
}
