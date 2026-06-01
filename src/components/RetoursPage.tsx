export default function RetoursPage({ onBack }: { onBack: () => void }) {
  return (
    <div className="min-h-screen bg-beige-light">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-brown-dark hover:text-brown transition-colors font-medium"
          >
            <i className="fas fa-arrow-left"></i>
            Retour
          </button>
          <h1 className="text-xl text-brown-dark font-bold" style={{ fontFamily: "'Aref Ruqaa', serif" }}>
            Sadanea Modesty
          </h1>
          <div className="w-20"></div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-12">
        {/* Titre */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl text-gold">
            <i className="fas fa-undo-alt"></i>
          </div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-brown-dark mb-2">
            Conditions de Retour
          </h1>
        </div>

        <div className="space-y-6">
          {/* Modalite de retour */}
          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
            <h2 className="font-serif text-lg font-bold text-brown-dark mb-4 flex items-center gap-2">
              <i className="fas fa-box-open text-gold"></i>
              Modalite de retour du colis
            </h2>
            <div className="space-y-3 text-brown/70 text-sm leading-relaxed">
              <p>Les retours se font librement et sont <strong className="text-brown-dark">a charge du client</strong>.</p>
              <p>Les frais de ports ne sont pas remboursables.</p>
              <p>Les promotions en cours sur l'annee sont bien reprises et peuvent faire l'objet d'un remboursement.</p>
            </div>
          </div>

          {/* Remboursements */}
          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
            <h2 className="font-serif text-lg font-bold text-brown-dark mb-4 flex items-center gap-2">
              <i className="fas fa-money-bill-wave text-gold"></i>
              Remboursements ou Avoirs
            </h2>
            <div className="space-y-3 text-brown/70 text-sm leading-relaxed">
              <p><strong className="text-brown-dark">Sadanea Modesty</strong> accepte les retours. Un remboursement ou un avoir pourra avoir lieu <strong className="text-brown-dark">hors frais de port</strong>.</p>
              <p><strong className="text-brown-dark">Nous ne procedons pas aux echanges.</strong></p>
              <p>Si vous souhaitez faire un echange, commandez au plus vite votre article en ligne, puis demandez le remboursement de l'article qui ne convient pas.</p>
            </div>
          </div>

          {/* Delai */}
          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
            <h2 className="font-serif text-lg font-bold text-brown-dark mb-4 flex items-center gap-2">
              <i className="fas fa-clock text-gold"></i>
              Delai de traitement
            </h2>
            <div className="space-y-3 text-brown/70 text-sm leading-relaxed">
              <p>Le traitement de votre retour et de votre remboursement se fera automatiquement sous un delai de <strong className="text-brown-dark">15 jours a reception du retour</strong>.</p>
              <p>Gardez bien votre numero de suivi en attendant le traitement de votre retour.</p>
            </div>
          </div>

          {/* Conditions a respecter */}
          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
            <h2 className="font-serif text-lg font-bold text-brown-dark mb-4 flex items-center gap-2">
              <i className="fas fa-clipboard-check text-gold"></i>
              Conditions de retour a respecter
            </h2>
            <div className="space-y-3 text-brown/70 text-sm leading-relaxed">
              <p>Les articles seront renvoyes par le client via la poste a ses frais sous <strong className="text-brown-dark">14 jours ouvres</strong>, en colis sans signature.</p>
              <p>Tout envoi non conforme ne pourra faire l'objet d'un traitement ou reclamation par le service retour. <em>(ex : lettre suivie / depot en point relais)</em></p>
              <p>Les articles devront etre renvoyes dans leur emballage individuel, <strong className="text-brown-dark">non portes, non utilises, non abimes, non laves</strong>.</p>
              <p>Si ces conditions ne sont pas remplies, le client ne pourra pas beneficier d'un remboursement ni d'un avoir en cas de retour non conforme.</p>
            </div>
          </div>

          {/* Procedure */}
          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
            <h2 className="font-serif text-lg font-bold text-brown-dark mb-4 flex items-center gap-2">
              <i className="fas fa-list-ol text-gold"></i>
              Procédure de retour
            </h2>
            <div className="space-y-3 text-brown/70 text-sm leading-relaxed">
              <p><strong className="text-brown-dark">1. Envoyer un email de demande de retour</strong> à <strong className="text-brown-dark">sadaneamodesty@gmail.com</strong> en indiquant votre numéro de commande, les articles concernés, et si vous souhaitez un remboursement ou un avoir. Sans cet email, votre retour ne pourra pas être traité.</p>
              <p><strong className="text-brown-dark">2. Attendre la validation</strong> : vous recevrez un email de confirmation avec la marche à suivre sous 48h ouvrées.</p>
              <p><strong className="text-brown-dark">3. Préparer le colis</strong> : les produits sont à retourner dans leur <strong className="text-brown-dark">emballage d'origine obligatoirement</strong>. Mentionnez le désir d'être remboursé ou de bénéficier d'un avoir sur votre facture <em>(entourez les articles renvoyés)</em> ou mentionnez-le sur papier libre.</p>
              <p><strong className="text-brown-dark">4. Fermer le colis</strong> : remettez les vêtements dans leur sachet et fermez solidement à l'aide d'un ruban large adhésif.</p>
              <p><strong className="text-brown-dark">5. Expédier</strong> : dans votre bureau de poste, optez pour un envoi en <strong className="text-brown-dark">Colissimo simple SANS recommandé</strong>. Ceci pour faciliter la livraison.</p>
              <p className="text-gold font-medium">⚠️ Important : aucun retour ne sera accepté sans l'email préalable de demande de retour.</p>
            </div>
          </div>

          {/* Adresse de retour */}
          <div className="bg-gold/10 border-2 border-gold/30 rounded-2xl p-6 md:p-8 text-center">
            <h2 className="font-serif text-lg font-bold text-brown-dark mb-4 flex items-center justify-center gap-2">
              <i className="fas fa-map-pin text-gold"></i>
              Adresse de retour
            </h2>
            <div className="text-brown-dark text-sm leading-relaxed">
              <p className="font-bold text-lg">Sadanea Modesty</p>
              <p>30 rue des Lads</p>
              <p>69500 Bron</p>
            </div>
            <p className="text-brown/50 text-xs mt-4">
              Pensez a conserver votre preuve d'envoi ou figure le numero de suivi. Vous pouvez a tout moment verifier son cheminement via le site internet de Colissimo.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
