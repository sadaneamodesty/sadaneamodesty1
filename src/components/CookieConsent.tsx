import { useState, useEffect } from 'react';

export default function CookieConsent() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('sadanea-cookies');
    if (!consent) {
      setShow(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('sadanea-cookies', 'accepted');
    setShow(false);
  };

  const handleDecline = () => {
    localStorage.setItem('sadanea-cookies', 'declined');
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:bottom-4 md:max-w-sm z-[250] animate-fade-in-up">
      <div className="bg-white rounded-2xl shadow-2xl p-5 border border-brown-light/10">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-10 h-10 bg-beige rounded-full flex items-center justify-center flex-shrink-0 text-brown">
            <i className="fas fa-cookie-bite"></i>
          </div>
          <div>
            <h4 className="font-medium text-brown-dark text-sm">Cookies</h4>
            <p className="text-brown/60 text-xs mt-1 leading-relaxed">
              Nous utilisons des cookies pour améliorer votre expérience. En continuant, vous acceptez notre politique de confidentialité.
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleAccept}
            className="flex-1 bg-brown-dark text-beige-light py-2 rounded-full text-xs font-medium hover:bg-brown transition-colors"
          >
            Accepter
          </button>
          <button
            onClick={handleDecline}
            className="flex-1 bg-beige text-brown-dark py-2 rounded-full text-xs font-medium hover:bg-brown-light/20 transition-colors"
          >
            Refuser
          </button>
        </div>
      </div>
    </div>
  );
}
