export default function PolitiquePage({ onBack }: { onBack: () => void }) {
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
            <i className="fas fa-shield-alt"></i>
          </div>
          <h1 className="font-serif text-3xl font-bold text-brown-dark mb-2">Politique de confidentialité</h1>
          <p className="text-brown/50 text-sm">Dernière mise à jour : Janvier 2026</p>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
            <h2 className="font-serif text-lg font-bold text-brown-dark mb-3 flex items-center gap-2">
              <i className="fas fa-user-shield text-gold"></i> Qui sommes-nous ?
            </h2>
            <p className="text-brown/70 text-sm leading-relaxed">
              Le site <strong className="text-brown-dark">Sadanea Modesty</strong> est édité par l'entreprise Sadanea Modesty,
              située au 30 rue des Lads, 69500 Bron. Contact : sadaneamodesty@gmail.com.
            </p>
          </div>

          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
            <h2 className="font-serif text-lg font-bold text-brown-dark mb-3 flex items-center gap-2">
              <i className="fas fa-database text-gold"></i> Données collectées
            </h2>
            <ul className="space-y-2 text-brown/70 text-sm leading-relaxed">
              <li>• <strong>Création de compte :</strong> nom, prénom, email, adresse</li>
              <li>• <strong>Newsletter :</strong> adresse email</li>
              <li>• <strong>Commande :</strong> nom, prénom, adresse, téléphone, détails de commande</li>
              <li>• <strong>Contact :</strong> nom, prénom, email, téléphone, message</li>
            </ul>
          </div>

          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
            <h2 className="font-serif text-lg font-bold text-brown-dark mb-3 flex items-center gap-2">
              <i className="fas fa-cookie-bite text-gold"></i> Cookies
            </h2>
            <p className="text-brown/70 text-sm leading-relaxed">
              Notre site utilise le stockage local de votre navigateur (localStorage) pour conserver
              votre panier, vos identifiants de connexion et vos préférences. Aucune donnée n'est transmise
              à des tiers. Vous pouvez effacer ces données à tout moment dans les paramètres de votre navigateur.
            </p>
          </div>

          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
            <h2 className="font-serif text-lg font-bold text-brown-dark mb-3 flex items-center gap-2">
              <i className="fas fa-lock text-gold"></i> Finalité et sécurité
            </h2>
            <p className="text-brown/70 text-sm leading-relaxed">
              Vos données sont utilisées exclusivement pour le traitement de vos commandes,
              l'envoi de newsletters (si vous y êtes inscrite) et l'amélioration de votre expérience.
              Elles sont stockées localement sur votre appareil et ne sont pas partagées avec des tiers.
            </p>
          </div>

          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
            <h2 className="font-serif text-lg font-bold text-brown-dark mb-3 flex items-center gap-2">
              <i className="fas fa-hand-paper text-gold"></i> Vos droits
            </h2>
            <p className="text-brown/70 text-sm leading-relaxed">
              Conformément au RGPD, vous disposez d'un droit d'accès, de rectification,
              de suppression et d'opposition concernant vos données personnelles.
              Pour exercer ces droits, contactez-nous à <strong className="text-brown-dark">sadaneamodesty@gmail.com</strong>.
              Nous répondons sous 30 jours maximum.
            </p>
          </div>

          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
            <h2 className="font-serif text-lg font-bold text-brown-dark mb-3 flex items-center gap-2">
              <i className="fas fa-gavel text-gold"></i> Contact
            </h2>
            <p className="text-brown/70 text-sm leading-relaxed">
              Pour toute question relative à cette politique :<br />
              ✉️ <strong className="text-brown-dark">sadaneamodesty@gmail.com</strong><br />
              📞 <strong className="text-brown-dark">04 72 34 32 12</strong>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
