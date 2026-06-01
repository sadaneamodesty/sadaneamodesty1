export default function MentionsLegalesPage({ onBack }: { onBack: () => void }) {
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
          <h1 className="font-serif text-3xl font-bold text-brown-dark mb-2">Mentions légales</h1>
          <p className="text-brown/50 text-sm">Conformément à la loi pour la confiance dans l'économie numérique</p>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
            <h2 className="font-serif text-lg font-bold text-brown-dark mb-3 flex items-center gap-2">
              <i className="fas fa-building text-gold"></i> Éditeur du site
            </h2>
            <div className="text-brown/70 text-sm leading-relaxed space-y-2">
              <p><strong className="text-brown-dark">Raison sociale :</strong> Sadanea Modesty</p>
              <p><strong className="text-brown-dark">Forme juridique :</strong> Auto-entrepreneur</p>
              <p><strong className="text-brown-dark">Siège social :</strong> 30 rue des Lads, 69500 Bron</p>
              <p><strong className="text-brown-dark">E-mail :</strong> sadaneamodesty@gmail.com</p>
              <p><strong className="text-brown-dark">Téléphone :</strong> 04 72 34 32 12</p>
              <p><strong className="text-brown-dark">Directrice de publication :</strong> Madame Sadanea</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
            <h2 className="font-serif text-lg font-bold text-brown-dark mb-3 flex items-center gap-2">
              <i className="fas fa-server text-gold"></i> Hébergement
            </h2>
            <div className="text-brown/70 text-sm leading-relaxed space-y-2">
              <p><strong className="text-brown-dark">Hébergeur :</strong> Vercel Inc.</p>
              <p><strong className="text-brown-dark">Siège :</strong> 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis</p>
              <p><strong className="text-brown-dark">Site web :</strong> vercel.com</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
            <h2 className="font-serif text-lg font-bold text-brown-dark mb-3 flex items-center gap-2">
              <i className="fas fa-copyright text-gold"></i> Propriété intellectuelle
            </h2>
            <p className="text-brown/70 text-sm leading-relaxed">
              L'ensemble des éléments constituant le site sadaneamodesty.com (textes, images, logo, 
              design, code source) est la propriété exclusive de <strong className="text-brown-dark">Sadanea Modesty</strong>. 
              Toute reproduction, modification, distribution ou exploitation de ces éléments, 
              sans autorisation écrite préalable, est strictement interdite et constitue une contrefaçon 
              sanctionnée par les articles L.335-2 et suivants du Code de la propriété intellectuelle.
            </p>
          </div>

          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
            <h2 className="font-serif text-lg font-bold text-brown-dark mb-3 flex items-center gap-2">
              <i className="fas fa-database text-gold"></i> Données personnelles
            </h2>
            <p className="text-brown/70 text-sm leading-relaxed">
              Conformément au Règlement Général sur la Protection des Données (RGPD), 
              vous disposez d'un droit d'accès, de rectification, d'effacement et d'opposition 
              concernant vos données personnelles. Pour exercer ces droits, contactez-nous à 
              <strong className="text-brown-dark"> sadaneamodesty@gmail.com</strong>. 
              Consultez notre politique de confidentialité pour plus de détails.
            </p>
          </div>

          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
            <h2 className="font-serif text-lg font-bold text-brown-dark mb-3 flex items-center gap-2">
              <i className="fas fa-cookie-bite text-gold"></i> Cookies
            </h2>
            <p className="text-brown/70 text-sm leading-relaxed">
              Le site utilise des cookies et le stockage local (localStorage) pour assurer 
              le bon fonctionnement du panier, la gestion de votre compte client et l'amélioration 
              de votre expérience de navigation. Aucune donnée personnelle n'est collectée à votre insu. 
              Vous pouvez désactiver les cookies dans les paramètres de votre navigateur.
            </p>
          </div>


        </div>
      </div>
    </div>
  );
}
