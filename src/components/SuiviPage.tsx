import { useState } from 'react';
import { getSuivi } from '../services/suiviDatabase';

export default function SuiviPage({ onBack }: { onBack: () => void }) {
  const [numeroColis, setNumeroColis] = useState('');
  const [suivi, setSuivi] = useState<ReturnType<typeof getSuivi>>(null);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!numeroColis.trim()) return;

    const result = getSuivi(numeroColis.trim());
    setSearched(true);
    if (result) {
      setSuivi(result);
    } else {
      setSuivi(null);
      setError('Aucun colis trouve avec ce numero de suivi.');
    }
  };

  const statutLabel = (statut: string): string => {
    const map: Record<string, string> = {
      preparation: 'En preparation',
      expedie: 'Expedie',
      en_transit: 'En transit',
      livre: 'Livre',
    };
    return map[statut] || statut;
  };

  const statutColor = (statut: string): string => {
    const map: Record<string, string> = {
      preparation: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      expedie: 'bg-blue-100 text-blue-700 border-blue-200',
      en_transit: 'bg-purple-100 text-purple-700 border-purple-200',
      livre: 'bg-green-100 text-green-700 border-green-200',
    };
    return map[statut] || 'bg-gray-100 text-gray-700';
  };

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

      <div className="max-w-2xl mx-auto px-4 py-12">
        {/* Titre */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl text-gold">
            <i className="fas fa-box"></i>
          </div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-brown-dark mb-2">
            Suivi de commande
          </h1>
          <p className="text-brown/50">
            Entrez votre numero de suivi pour suivre l'avancement de votre colis
          </p>
        </div>

        {/* Formulaire recherche */}
        <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8 mb-8">
          <form onSubmit={handleSearch} className="flex gap-3">
            <div className="relative flex-1">
              <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-brown/30"></i>
              <input
                type="text"
                value={numeroColis}
                onChange={e => setNumeroColis(e.target.value)}
                placeholder="Numero de suivi (ex: 6A12345678901)"
                className="w-full bg-beige border border-brown-light/20 rounded-xl pl-10 pr-4 py-3 text-brown-dark placeholder-brown/30 text-sm focus:outline-none focus:border-gold transition-all"
              />
            </div>
            <button
              type="submit"
              className="bg-brown-dark text-beige-light px-6 py-3 rounded-xl font-medium hover:bg-brown transition-colors text-sm"
            >
              <i className="fas fa-search mr-2"></i>
              Suivre
            </button>
          </form>
        </div>

        {/* Resultat */}
        {searched && (
          <>
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center">
                <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3 text-xl text-red-400">
                  <i className="fas fa-exclamation-circle"></i>
                </div>
                <p className="text-red-600 text-sm">{error}</p>
                <p className="text-red-400 text-xs mt-2">
                  Verifiez votre numero de suivi ou contactez notre service client.
                </p>
              </div>
            )}

            {suivi && (
              <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
                {/* En-tete colis */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-brown-light/10">
                  <div>
                    <p className="text-xs text-brown/50 uppercase tracking-wider">Colis</p>
                    <p className="font-mono font-bold text-brown-dark">{suivi.numeroColis}</p>
                  </div>
                  <span className={`text-xs px-3 py-1.5 rounded-full border font-medium ${statutColor(suivi.statut)}`}>
                    {statutLabel(suivi.statut)}
                  </span>
                </div>

                {/* Infos */}
                <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                  <div>
                    <p className="text-brown/50 text-xs">Client</p>
                    <p className="text-brown-dark font-medium">{suivi.nomClient}</p>
                  </div>
                  <div>
                    <p className="text-brown/50 text-xs">Date de commande</p>
                    <p className="text-brown-dark font-medium">{new Date(suivi.dateCommande).toLocaleDateString()}</p>
                  </div>
                </div>

                {/* Etapes de suivi */}
                <h3 className="font-serif text-lg font-bold text-brown-dark mb-4">
                  <i className="fas fa-timeline text-gold mr-2"></i>
                  Etapes du colis
                </h3>
                <div className="space-y-0">
                  {suivi.etapes.map((etape, i) => (
                    <div key={i} className="flex gap-4 pb-4 relative">
                      {/* Ligne verticale */}
                      {i < suivi.etapes.length - 1 && (
                        <div className="absolute left-[11px] top-3 bottom-0 w-0.5 bg-gold/30"></div>
                      )}
                      {/* Point */}
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
                        i === suivi.etapes.length - 1 ? 'bg-gold text-white' : 'bg-beige text-brown'
                      }`}>
                        {i === suivi.etapes.length - 1
                          ? <i className="fas fa-check text-[10px]"></i>
                          : <span className="text-[10px] font-bold">{i + 1}</span>
                        }
                      </div>
                      {/* Contenu */}
                      <div className="flex-1 pb-2">
                        <p className="text-sm font-medium text-brown-dark">{etape.statut}</p>
                        <p className="text-xs text-brown/50">{etape.lieu}</p>
                        <p className="text-xs text-brown/40">{new Date(etape.date).toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
