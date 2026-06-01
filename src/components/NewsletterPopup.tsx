import { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { addClient } from '../services/clientDatabase';

const SERVICE_ID = 'service_650yvw9';
const TEMPLATE_ID = 'template_contact';
const PUBLIC_KEY = 'ecCuVI5tsLYI-02Jh';

export default function NewsletterPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    // Ne pas afficher le pop-up si la personne a deja cree un compte
    const hasAccount = localStorage.getItem('sadanea-current-user');
    if (hasAccount) {
      localStorage.setItem('sadanea-popup-dismissed', 'true');
      return;
    }

    const dismissed = localStorage.getItem('sadanea-popup-dismissed');
    if (!dismissed) {
      const timer = setTimeout(() => setIsOpen(true), 10000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    setIsOpen(false);
    localStorage.setItem('sadanea-popup-dismissed', 'true');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    // Verifier si cet email a deja un compte scelle
    const accountSealed = localStorage.getItem(`sadanea-account-sealed-${email}`);
    if (accountSealed) {
      setSubmitted(true);
      return;
    }

    // Verifier si cet email a deja recu un code
    const alreadyReceived = localStorage.getItem(`sadanea-code-${email}`);
    if (alreadyReceived) {
      setSubmitted(true);
      setTimeout(() => {
        setIsOpen(false);
        localStorage.setItem('sadanea-popup-dismissed', 'true');
      }, 3000);
      return;
    }

    setSending(true);

    // Generer un code unique
    const codeUnique = 'BIENVENUE' + Math.random().toString(36).substring(2, 6).toUpperCase();

    // Marquer cet email comme ayant recu son code
    localStorage.setItem(`sadanea-code-${email}`, codeUnique);

    // Ajouter a la base de donnees clients
    addClient({ email, source: 'popup', date: new Date().toISOString() });

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          to_name: email.split('@')[0],
          to_email: email,
          from_name: 'Sadanea Modesty',
          reply_to: 'sadaneamodesty@gmail.com',
          client_nom: '',
          client_prenom: '',
          client_email: email,
          client_telephone: '',
          client_message: `🎁 Votre code de reduction -10% : ${codeUnique}\n\nValable 30 jours sur tout le site Sadanea Modesty.\n\nA bientot !`,
        },
        PUBLIC_KEY
      );
    } catch (error) {
      console.error('Erreur envoi code promo :', error);
    }

    setSending(false);
    setSubmitted(true);
    setTimeout(() => {
      setIsOpen(false);
      localStorage.setItem('sadanea-popup-dismissed', 'true');
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={handleDismiss}
      ></div>

      <div className="relative bg-beige-light rounded-2xl shadow-2xl max-w-md w-full p-8 animate-fade-in-up overflow-hidden">
        <button
          onClick={handleDismiss}
          className="absolute top-4 right-4 w-8 h-8 bg-beige rounded-full flex items-center justify-center text-brown hover:bg-brown-light/20 transition-colors z-10"
        >
          <i className="fas fa-times"></i>
        </button>

        <div className="absolute -top-10 -right-10 w-32 h-32 bg-gold/10 rounded-full blur-2xl"></div>
        <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-brown/5 rounded-full blur-2xl"></div>

        {!submitted ? (
          <>
            <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
              <span className="animate-float">🌴</span>
            </div>

            <h3 className="font-serif text-2xl font-bold text-brown-dark text-center mb-2">
              -10% sur votre premiere commande
            </h3>
            <p className="text-brown/60 text-center text-sm mb-6">
              Inscrivez-vous et recevez votre code de reduction unique par email
            </p>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre adresse email"
                required
                className="w-full border border-brown-light/20 rounded-full px-5 py-3 text-sm focus:outline-none focus:border-gold transition-all bg-white"
              />
              <button
                type="submit"
                disabled={sending}
                className="w-full bg-brown-dark text-beige-light py-3 rounded-full font-medium hover:bg-brown transition-colors text-sm disabled:opacity-50"
              >
                {sending ? (
                  <>
                    <i className="fas fa-spinner fa-spin mr-2"></i>
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <i className="fas fa-gift mr-2"></i>
                    Recevoir mon code
                  </>
                )}
              </button>
            </form>

            <button
              onClick={handleDismiss}
              className="w-full text-center text-brown/40 text-xs mt-4 hover:text-brown/60 transition-colors"
            >
              Non merci, je prefere payer le plein tarif
            </button>
          </>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
              <i className="fas fa-check-circle text-green-500"></i>
            </div>
            <h3 className="font-serif text-2xl font-bold text-brown-dark mb-2">
              {localStorage.getItem(`sadanea-account-sealed-${email}`)
                ? 'Compte deja existant'
                : localStorage.getItem(`sadanea-code-${email}`)
                  ? 'Code deja envoye !'
                  : 'Merci !'}
            </h3>
            <p className="text-brown/60 text-sm">
              {localStorage.getItem(`sadanea-account-sealed-${email}`)
                ? 'Vous possedez deja un compte Sadanea Modesty. Connectez-vous a votre espace personnel.'
                : localStorage.getItem(`sadanea-code-${email}`)
                  ? 'Vous avez deja recu votre code. Verifiez votre boite mail.'
                  : 'Votre code a ete envoye par email.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
