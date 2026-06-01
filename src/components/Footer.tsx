export default function Footer({ onNavigateToContact, onNavigateToAdmin, onNavigateToRetours, onNavigateToSuivi, onNavigateToFAQ, onNavigateToPolitique, onNavigateToCGV, onNavigateToMentions, onNavigateToAPropos, onNavigateToTrace }: { onNavigateToContact?: () => void; onNavigateToAdmin?: () => void; onNavigateToRetours?: () => void; onNavigateToSuivi?: () => void; onNavigateToFAQ?: () => void; onNavigateToPolitique?: () => void; onNavigateToCGV?: () => void; onNavigateToMentions?: () => void; onNavigateToAPropos?: () => void; onNavigateToTrace?: () => void }) {
  return (
    <footer className="bg-[#5A3520] text-beige/80 relative">
      <div className="relative h-8 overflow-hidden">
        <svg viewBox="0 0 1440 60" className="absolute bottom-0 w-full" preserveAspectRatio="none">
          <path fill="#5A3520" d="M0,60L48,50C96,40,192,20,288,25C384,30,480,60,576,55C672,50,768,10,864,15C960,20,1056,60,1152,55C1248,50,1344,0,1392,5L1440,10L1440,60L1392,60C1344,60,1248,60,1152,60C1056,60,960,60,864,60C768,60,672,60,576,60C480,60,384,60,288,60C192,60,96,60,48,60L0,60Z"></path>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="mb-3">
              <span className="block text-2xl text-beige-light font-bold tracking-wider" style={{ fontFamily: "'Aref Ruqaa', serif" }}>
                <span className="text-gold">✦</span> Sadanea
              </span>
              <span className="block text-lg text-gold tracking-[0.3em] uppercase" style={{ fontFamily: "'Aref Ruqaa', serif" }}>
                Modesty
              </span>
            </h3>
            <div className="flex gap-3 mt-4">
              {['facebook-f', 'instagram', 'pinterest-p', 'tiktok'].map(social => (
                <a key={social} href={social === 'instagram' ? 'https://instagram.com/sadanea.modesty' : social === 'facebook-f' ? 'https://facebook.com/sadaneamodesty' : social === 'pinterest-p' ? 'https://pinterest.com/sadaneamodesty' : 'https://tiktok.com/@sadaneamodesty'} target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-beige/10 hover:bg-gold rounded-full flex items-center justify-center text-beige hover:text-white transition-all duration-300 hover:-translate-y-1 text-sm">
                  <i className={`fab fa-${social}`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* Service Client */}
          <div>
            <h4 className="font-serif text-lg font-bold text-beige-light mb-6 relative inline-block">
              Service Client
              <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-gold"></span>
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); onNavigateToContact?.(); }} className="flex items-center gap-2 text-sm hover:text-beige-light transition-colors group">
                  <i className="fas fa-envelope w-4 text-gold/60 text-xs group-hover:text-gold transition-colors"></i>
                  Contactez-nous
                </a>
              </li>
              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); onNavigateToRetours?.(); }} className="flex items-center gap-2 text-sm hover:text-beige-light transition-colors group">
                  <i className="fas fa-truck w-4 text-gold/60 text-xs group-hover:text-gold transition-colors"></i>
                  Livraison & Retours
                </a>
              </li>

              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); onNavigateToFAQ?.(); }} className="flex items-center gap-2 text-sm hover:text-beige-light transition-colors group">
                  <i className="fas fa-circle-question w-4 text-gold/60 text-xs group-hover:text-gold transition-colors"></i>
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); onNavigateToSuivi?.(); }} className="flex items-center gap-2 text-sm hover:text-beige-light transition-colors group">
                  <i className="fas fa-box w-4 text-gold/60 text-xs group-hover:text-gold transition-colors"></i>
                  Suivi de commande
                </a>
              </li>
            </ul>
          </div>

          {/* Informations */}
          <div>
            <h4 className="font-serif text-lg font-bold text-beige-light mb-6 relative inline-block">
              Informations
              <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-gold"></span>
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); onNavigateToAPropos?.(); }} className="flex items-center gap-2 text-sm hover:text-beige-light transition-colors group">
                  <i className="fas fa-info-circle w-4 text-gold/60 text-xs group-hover:text-gold transition-colors"></i>
                  À Propos
                </a>
              </li>
              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); onNavigateToMentions?.(); }} className="flex items-center gap-2 text-sm hover:text-beige-light transition-colors group">
                  <i className="fas fa-file-contract w-4 text-gold/60 text-xs group-hover:text-gold transition-colors"></i>
                  Mentions légales
                </a>
              </li>
              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); onNavigateToPolitique?.(); }} className="flex items-center gap-2 text-sm hover:text-beige-light transition-colors group">
                  <i className="fas fa-shield w-4 text-gold/60 text-xs group-hover:text-gold transition-colors"></i>
                  Politique de confidentialite
                </a>
              </li>
              <li>
                <a href="#" onClick={(e) => { e.preventDefault(); onNavigateToCGV?.(); }} className="flex items-center gap-2 text-sm hover:text-beige-light transition-colors group">
                  <i className="fas fa-gavel w-4 text-gold/60 text-xs group-hover:text-gold transition-colors"></i>
                  CGV
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Payments */}
          <div>
            <h4 className="font-serif text-lg font-bold text-beige-light mb-6 relative inline-block">
              Paiement Sécurisé
              <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-gold"></span>
            </h4>
            <div className="flex flex-wrap gap-2 mb-6">
              {['cc-visa', 'cc-mastercard', 'cc-apple-pay'].map(card => (
                <div key={card} className="w-12 h-8 bg-beige/10 rounded flex items-center justify-center text-xl text-beige/60">
                  <i className={`fab fa-${card}`}></i>
                </div>
              ))}
            </div>
            <div className="space-y-2 text-sm">
              <p className="flex items-center gap-2">
                <i className="fas fa-phone text-gold w-4 text-xs"></i>
                +33 1 23 45 67 89
              </p>
              <p className="flex items-center gap-2">
                <i className="fas fa-envelope text-gold w-4 text-xs"></i>
                sadaneamodesty@gmail.com
              </p>
              <p className="flex items-center gap-2">
                <i className="fas fa-map-marker-alt text-gold w-4 text-xs"></i>
                Lyon, France
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-beige/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <p className="text-beige/40 text-sm">
              © 2026 Sadanea Modesty - Tous droits reserves
            </p>
            <button onClick={onNavigateToAdmin} className="text-beige/20 text-xs hover:text-beige/40 transition-colors">
              Admin
            </button>
            <button onClick={() => onNavigateToTrace?.()} className="text-beige/20 text-xs hover:text-beige/40 transition-colors">
              Trace
            </button>
          </div>
          <div className="flex items-center gap-4 text-beige/40 text-sm">
            <span className="flex items-center gap-1">
              <i className="fas fa-palette text-gold/60"></i>
              Design par Sadanea
            </span>
            <span className="flex items-center gap-1">
              <i className="fas fa-heart text-red-400 text-xs animate-pulse"></i>
              Fait avec passion
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
