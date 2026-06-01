export default function CGVPage({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-beige-light">
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <button onClick={onBack} className="flex items-center gap-2 text-brown-dark hover:text-brown font-medium">
            <i className="fas fa-arrow-left"></i> Retour
          </button>
          <h1 className="text-xl text-brown-dark font-bold" style={{ fontFamily: "'Aref Ruqaa', serif" }}>Sadanea Modesty</h1>
          <div className="w-20"></div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl text-gold">
            <i className="fas fa-file-contract"></i>
          </div>
          <h1 className="font-serif text-3xl font-bold text-brown-dark mb-2">
            Conditions Générales de Vente
          </h1>
          <p className="text-brown/50 text-sm">En vigueur au 1er janvier 2026</p>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
            <h2 className="font-serif text-lg font-bold text-brown-dark mb-3">1. Objet</h2>
            <p className="text-brown/70 text-sm leading-relaxed">
              Les présentes CGV régissent la vente en ligne des produits proposés par <strong>Sadanea Modesty</strong> (abayas, burkinis, kimonos) sur le site sadaneamodesty.com.
            </p>
          </div>

          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
            <h2 className="font-serif text-lg font-bold text-brown-dark mb-3">2. Prix</h2>
            <p className="text-brown/70 text-sm leading-relaxed">
              Tous les prix sont affichés en euros, toutes taxes comprises (TTC). Les frais de livraison 
              sont indiqués avant validation de la commande. La livraison est offerte à partir de 100€ d'achat.
            </p>
          </div>

          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
            <h2 className="font-serif text-lg font-bold text-brown-dark mb-3">3. Commande</h2>
            <p className="text-brown/70 text-sm leading-relaxed">
              La commande est validée après clic sur le bouton "Commander" et constitue un contrat entre vous 
              et Sadanea Modesty. Un email de confirmation est envoyé sous 24h. Nous nous réservons le droit 
              d'annuler une commande en cas de stock indisponible.
            </p>
          </div>

          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
            <h2 className="font-serif text-lg font-bold text-brown-dark mb-3">4. Paiement</h2>
            <p className="text-brown/70 text-sm leading-relaxed">
              Le paiement s'effectue par carte bancaire, PayPal ou Apple Pay. Les transactions sont sécurisées. 
              La commande n'est expédiée qu'après encaissement complet du paiement.
            </p>
          </div>

          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
            <h2 className="font-serif text-lg font-bold text-brown-dark mb-3">5. Livraison</h2>
            <p className="text-brown/70 text-sm leading-relaxed">
              Les commandes sont traitées sous 2 à 4 jours ouvrés et livrées en 3 à 5 jours ouvrés 
              en France métropolitaine. Un numéro de suivi est communiqué par email. La livraison est offerte 
              dès 100€ d'achat.
            </p>
          </div>

          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
            <h2 className="font-serif text-lg font-bold text-brown-dark mb-3">6. Droit de rétractation</h2>
            <p className="text-brown/70 text-sm leading-relaxed">
              Conformément à l'article L221-28 du Code de la consommation, vous disposez de 14 jours ouvrés 
              après réception pour exercer votre droit de rétractation. Les articles doivent être retournés 
              dans leur état d'origine (non portés, non lavés). Les frais de retour sont à votre charge.
            </p>
          </div>

          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
            <h2 className="font-serif text-lg font-bold text-brown-dark mb-3">7. Remboursement</h2>
            <p className="text-brown/70 text-sm leading-relaxed">
              Le remboursement est effectué sous 15 jours maximum après réception du retour. Les frais 
              de livraison initiaux ne sont pas remboursés. Le remboursement est effectué sur le moyen 
              de paiement utilisé lors de la commande.
            </p>
          </div>

          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
            <h2 className="font-serif text-lg font-bold text-brown-dark mb-3">8. Contact</h2>
            <p className="text-brown/70 text-sm leading-relaxed">
              Pour toute question relative aux présentes CGV :<br />
              ✉️ <strong className="text-brown-dark">sadaneamodesty@gmail.com</strong><br />
              📞 <strong className="text-brown-dark">04 72 34 32 12</strong><br />
              📍 Sadanea Modesty, 30 rue des Lads, 69500 Bron
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
