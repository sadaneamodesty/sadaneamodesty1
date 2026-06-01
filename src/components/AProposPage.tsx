export default function AProposPage({ onBack }: { onBack: () => void }) {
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
            <i className="fas fa-heart"></i>
          </div>
          <h1 className="font-serif text-3xl font-bold text-brown-dark mb-2">À Propos</h1>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8 text-center">
            <p className="text-brown/70 text-sm leading-relaxed">
              <strong className="text-brown-dark">Sadanea Modesty</strong> est une marque française 
              spécialisée dans la mode modeste et élégante. Nous créons des abayas, burkinis et kimonos 
              confectionnés avec des tissus premium, alliant raffinement, pudeur et modernité.
            </p>
          </div>

          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
            <h2 className="font-serif text-lg font-bold text-brown-dark mb-3 flex items-center gap-2">
              <i className="fas fa-sparkles text-gold"></i> Notre mission
            </h2>
            <p className="text-brown/70 text-sm leading-relaxed">
              Offrir aux femmes musulmanes des vêtements qui subliment leur beauté tout en respectant 
              leurs valeurs. Chaque pièce est pensée pour allier confort, élégance et pudeur, 
              de la plage au quotidien.
            </p>
          </div>

          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
            <h2 className="font-serif text-lg font-bold text-brown-dark mb-3 flex items-center gap-2">
              <i className="fas fa-hand-sparkles text-gold"></i> Savoir-faire
            </h2>
            <p className="text-brown/70 text-sm leading-relaxed">
              Toutes nos créations sont confectionnées avec soin par des artisans passionnés. 
              Nous sélectionnons les plus beaux tissus pour un tombé impeccable et un confort absolu.
            </p>
          </div>

          <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8 text-center">
            <p className="text-brown/70 text-sm">
              📍 30 rue des Lads, 69500 Bron<br />
              ✉️ sadaneamodesty@gmail.com<br />
              📞 04 72 34 32 12
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
