import { useState } from 'react';
import emailjs from '@emailjs/browser';

const SERVICE_ID = 'service_650yvw9';
const TEMPLATE_ID = 'template_contact';
const PUBLIC_KEY = 'ecCuVI5tsLYI-02Jh';

export default function ContactPage({ onBack }: { onBack: () => void }) {
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [telephone, setTelephone] = useState('');
  const [commentaires, setCommentaires] = useState('');
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nom || !prenom || !email || !telephone || !commentaires) return;

    setSending(true);

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          to_name: 'Équipe Sadanea',
          to_email: 'sadaneamodesty@gmail.com',
          from_name: `${prenom} ${nom}`,
          reply_to: email,
          client_nom: nom,
          client_prenom: prenom,
          client_email: email,
          client_telephone: telephone,
          client_message: commentaires,
        },
        PUBLIC_KEY
      );

      setSent(true);
      setNom('');
      setPrenom('');
      setEmail('');
      setTelephone('');
      setCommentaires('');
      setTimeout(() => setSent(false), 4000);
    } catch (error) {
      console.error('Erreur envoi message contact :', error);
    }
    setSending(false);
  };

  return (
    <div className="min-h-screen bg-beige-light">
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <button onClick={onBack} className="flex items-center gap-2 text-brown-dark hover:text-brown transition-colors font-medium">
            <i className="fas fa-arrow-left"></i> Retour
          </button>
          <h1 className="text-xl text-brown-dark font-bold" style={{ fontFamily: "'Aref Ruqaa', serif" }}>Sadanea Modesty</h1>
          <div className="w-20"></div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-12 md:py-16">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl text-gold">
            <i className="fas fa-headset"></i>
          </div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-brown-dark mb-2">
            Contactez-nous
          </h1>
          <p className="text-brown/50 max-w-md mx-auto">
            Notre équipe est à votre écoute pour toute question ou demande
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl p-6 md:p-8 brown-shadow">
            <h2 className="font-serif text-xl font-bold text-brown-dark mb-6 flex items-center gap-2">
              <i className="fas fa-concierge-bell text-gold"></i>
              SERVICE CLIENT
            </h2>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-beige rounded-full flex items-center justify-center flex-shrink-0 text-brown">
                  <i className="fas fa-envelope"></i>
                </div>
                <div>
                  <p className="font-medium text-brown-dark text-sm">E-mail</p>
                  <a href="mailto:sadaneamodesty@gmail.com" className="text-brown/70 hover:text-gold transition-colors text-sm break-all">
                    sadaneamodesty@gmail.com
                  </a>
                  <p className="text-brown/40 text-xs mt-1">
                    <i className="fas fa-clock mr-1"></i>
                    Délai de traitement de 2 à 4 jours ouvrés, hors week-end
                  </p>
                </div>
              </div>

              <div className="h-px bg-brown-light/20"></div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-beige rounded-full flex items-center justify-center flex-shrink-0 text-brown">
                  <i className="fas fa-phone"></i>
                </div>
                <div>
                  <p className="font-medium text-brown-dark text-sm">Téléphone</p>
                  <a href="tel:0472343212" className="text-brown/70 hover:text-gold transition-colors text-sm">
                    04 72 34 32 12
                  </a>
                  <p className="text-brown/40 text-xs mt-1">
                    <i className="fas fa-calendar-alt mr-1"></i>
                    Lundi au vendredi, de 09h à 16h
                  </p>
                </div>
              </div>

              <div className="h-px bg-brown-light/20"></div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-beige rounded-full flex items-center justify-center flex-shrink-0 text-brown">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <div>
                  <p className="font-medium text-brown-dark text-sm">Siège</p>
                  <p className="text-brown/70 text-sm">Lyon, France</p>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-brown-light/10">
              <p className="text-brown/50 text-xs mb-3">Suivez-nous</p>
              <div className="flex gap-3">
                {[
                  { icon: 'fa-instagram', label: 'Instagram', url: 'https://instagram.com/sadanea.modesty' },
                  { icon: 'fa-facebook-f', label: 'Facebook', url: 'https://facebook.com/sadaneamodesty' },
                  { icon: 'fa-pinterest-p', label: 'Pinterest', url: 'https://pinterest.com/sadaneamodesty' },
                  { icon: 'fa-tiktok', label: 'TikTok', url: 'https://tiktok.com/@sadaneamodesty' },
                ].map(social => (
                  <a key={social.label} href={(social as { url?: string }).url || '#'} target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-beige hover:bg-gold rounded-full flex items-center justify-center text-brown hover:text-white transition-all duration-300 text-sm" title={social.label}>
                    <i className={`fab ${social.icon}`}></i>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 md:p-8 brown-shadow">
            <h2 className="font-serif text-xl font-bold text-brown-dark mb-6 flex items-center gap-2">
              <i className="fas fa-pen-to-square text-gold"></i>
              Envoyez-nous un message
            </h2>

            {sent && (
              <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm animate-fade-in-up flex items-center gap-2">
                <i className="fas fa-check-circle"></i>
                Votre message a bien été envoyé ! Nous vous répondrons dans les meilleurs délais.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-brown-dark mb-1.5">
                    Nom <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={nom}
                    onChange={e => setNom(e.target.value)}
                    placeholder="Nom"
                    required
                    className="w-full bg-beige border border-brown-light/20 rounded-xl px-4 py-3 text-brown-dark placeholder-brown/30 text-sm focus:outline-none focus:border-gold transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-brown-dark mb-1.5">
                    Prénom <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    value={prenom}
                    onChange={e => setPrenom(e.target.value)}
                    placeholder="Prénom"
                    required
                    className="w-full bg-beige border border-brown-light/20 rounded-xl px-4 py-3 text-brown-dark placeholder-brown/30 text-sm focus:outline-none focus:border-gold transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-brown-dark mb-1.5">
                  E-mail <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <i className="fas fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-brown/30 text-sm"></i>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="adresse@email.com"
                    required
                    className="w-full bg-beige border border-brown-light/20 rounded-xl pl-10 pr-4 py-3 text-brown-dark placeholder-brown/30 text-sm focus:outline-none focus:border-gold transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-brown-dark mb-1.5">
                  Téléphone <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <i className="fas fa-phone absolute left-4 top-1/2 -translate-y-1/2 text-brown/30 text-sm"></i>
                  <input
                    type="tel"
                    value={telephone}
                    onChange={e => setTelephone(e.target.value)}
                    placeholder="06 12 34 56 78"
                    required
                    className="w-full bg-beige border border-brown-light/20 rounded-xl pl-10 pr-4 py-3 text-brown-dark placeholder-brown/30 text-sm focus:outline-none focus:border-gold transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-brown-dark mb-1.5">
                  Commentaires <span className="text-red-400">*</span>
                </label>
                <textarea
                  value={commentaires}
                  onChange={e => setCommentaires(e.target.value)}
                  placeholder="Décrivez votre demande..."
                  rows={5}
                  required
                  className="w-full bg-beige border border-brown-light/20 rounded-xl px-4 py-3 text-brown-dark placeholder-brown/30 text-sm focus:outline-none focus:border-gold transition-all resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={sending}
                className="w-full bg-brown-dark text-beige-light py-3.5 rounded-xl font-medium hover:bg-brown transition-all duration-300 hover:shadow-lg hover:shadow-brown/20 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {sending ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <i className="fas fa-paper-plane"></i>
                    Envoyer le message
                  </>
                )}
              </button>

              <p className="text-brown/40 text-xs text-center">
                <i className="fas fa-lock mr-1"></i>
                Vos informations sont protégées et ne seront jamais partagées.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
