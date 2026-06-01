import { useState } from 'react';

const faqs = [
  {
    question: 'Comment passer commande ?',
    reponse: 'Pour commander, il vous suffit de parcourir nos collections (Abayas, Burkinis, Kimonos), de sélectionner le modèle de votre choix, de choisir votre taille et de cliquer sur "Ajouter au panier". Une fois vos articles sélectionnés, cliquez sur l\'icône panier en haut à droite pour finaliser votre commande.',
  },
  {
    question: 'Quels sont les délais de livraison ?',
    reponse: 'Les commandes sont traitées sous 2 à 4 jours ouvrés. La livraison en France métropolitaine prend ensuite 3 à 5 jours ouvrés. Vous recevrez un numéro de suivi par email dès que votre commande est expédiée. La livraison est offerte à partir de 100€ d\'achat.',
  },
  {
    question: 'Comment retourner un article ?',
    reponse: 'Vous avez 14 jours ouvrés après réception pour retourner un article. Les articles doivent être renvoyés dans leur emballage d\'origine, non portés, non lavés, non abîmés. Le retour est à vos frais, en Colissimo simple sans recommandé à l\'adresse : Sadanea Modesty, 30 rue des Lads, 69500 Bron. Consultez la page Livraison & Retours pour plus de détails.',
  },
  {
    question: 'Comment utiliser mon code promo ?',
    reponse: 'Lorsque vous êtes dans votre panier, un champ "Code promo" est disponible. Entrez votre code (ex : BIENVENUEXXXX) et cliquez sur "Appliquer". La réduction se calcule automatiquement sur le total de votre commande. Chaque code est à usage unique.',
  },
  {
    question: 'Quels sont les moyens de paiement acceptés ?',
    reponse: 'Nous acceptons les paiements par carte bancaire (Visa, Mastercard), PayPal et Apple Pay. Tous les paiements sont sécurisés. Vos informations bancaires ne sont jamais stockées sur notre site.',
  },
  {
    question: 'Puis-je modifier ma commande ?',
    reponse: 'Vous pouvez modifier votre commande dans les 24 heures suivant celle-ci en contactant notre service client à sadaneamodesty@gmail.com ou au 04 72 34 32 12. Passé ce délai, la commande est déjà en préparation et ne pourra plus être modifiée.',
  },
];

export default function FAQPage({ onBack }: { onBack: () => void }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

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

      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl text-gold">
            <i className="fas fa-question-circle"></i>
          </div>
          <h1 className="font-serif text-3xl font-bold text-brown-dark mb-2">FAQ</h1>
          <p className="text-brown/50 text-sm">Questions fréquemment posées par nos clientes</p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden brown-shadow-sm">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="font-medium text-brown-dark pr-4">{faq.question}</span>
                <i className={`fas fa-chevron-down text-brown/40 text-sm transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`}></i>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${openIndex === i ? 'max-h-96 pb-5 px-5' : 'max-h-0'}`}>
                <p className="text-brown/70 text-sm leading-relaxed">{faq.reponse}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10 p-6 bg-white rounded-2xl brown-shadow">
          <p className="text-brown-dark font-medium mb-2">Vous n'avez pas trouvé votre réponse ?</p>
          <p className="text-brown/50 text-sm">
            Contactez notre service client à <strong className="text-brown-dark">sadaneamodesty@gmail.com</strong> ou au <strong className="text-brown-dark">04 72 34 32 12</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
