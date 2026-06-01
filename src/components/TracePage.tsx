import { useState } from 'react';
import { getAllSuivis, updateSuivi } from '../services/suiviDatabase';
import StockManager from './StockManager';
import FournisseursManager from './FournisseursManager';

export default function TracePage({ onBack }: { onBack: () => void }) {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [, setRefresh] = useState(0);
  const commandes = getAllSuivis();
  const [searchColis, setSearchColis] = useState('');
  const [showColisSuggestions, setShowColisSuggestions] = useState(false);
  const [selectedColis, setSelectedColis] = useState<{ numeroColis: string; nomClient: string; dateCommande: string; statut: string; etapes: { statut: string; date: string }[] } | null>(null);

  const filteredCommandes = searchColis.trim()
    ? commandes.filter(c => c.numeroColis.toLowerCase().includes(searchColis.toLowerCase()) || c.nomClient.toLowerCase().includes(searchColis.toLowerCase()))
    : commandes;

  const statutLabel = (s: string) => ({ preparation: 'Préparation', expedie: 'Expédié', en_transit: 'Transit', livre: 'Livré' }[s] || s);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === import.meta.env.VITE_ADMIN_PASSWORD) {
      setAuthenticated(true);
      setError('');
    } else {
      setError('Mot de passe incorrect');
    }
  };

  const handleUpdate = (num: string, s: string) => {
    const cmd = commandes.find(c => c.numeroColis === num);
    if (!cmd) return;
    const labels: Record<string, string> = { preparation: 'En préparation', expedie: 'Colis expédié', en_transit: 'En transit', livre: 'Colis livré' };
    const order = ['preparation', 'expedie', 'en_transit', 'livre'];
    const cur = order.indexOf(cmd.statut);
    const nxt = order.indexOf(s);
    if (nxt <= cur && cmd.statut !== s) return;
    updateSuivi(num, { statut: s as 'preparation' | 'expedie' | 'en_transit' | 'livre', etapes: [...cmd.etapes, { date: new Date().toISOString(), statut: labels[s], lieu: s === 'livre' ? 'Domicile Client' : 'Sadanea Modesty - Lyon' }] });
    setRefresh(r => r + 1);
  };

  const statutColor = (s: string) => s === 'livre' ? 'bg-green-100 text-green-700' : s === 'en_transit' ? 'bg-purple-100 text-purple-700' : s === 'expedie' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700';

  if (!authenticated) {
    return (
      <div className="min-h-screen bg-beige-light flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl brown-shadow p-8 max-w-sm w-full">
          <div className="text-center mb-6">
            <div className="w-14 h-14 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-3 text-xl text-gold">
              <i className="fas fa-lock"></i>
            </div>
            <h2 className="font-serif text-xl font-bold text-brown-dark">Traçabilité</h2>
            <p className="text-brown/50 text-sm">Accès réservé</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-brown-dark mb-1.5">Mot de passe</label>
              <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Mot de passe" className="w-full bg-beige border border-brown-light/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold" />
            </div>
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button type="submit" className="w-full bg-brown-dark text-beige-light py-3 rounded-xl font-medium hover:bg-brown transition-colors">Accéder</button>
            <button type="button" onClick={onBack} className="w-full text-brown/40 text-sm hover:text-brown">Retour au site</button>
          </form>
        </div>
      </div>
    );
  }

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

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl text-gold">
            <i className="fas fa-satellite-dish"></i>
          </div>
          <h1 className="font-serif text-3xl font-bold text-brown-dark mb-2">Traçabilité</h1>
          <p className="text-brown/50 text-sm">Suivi des commandes et gestion logistique</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-8">
          {[
            { label: 'Total', value: commandes.length, color: 'bg-brown-dark', icon: 'fa-boxes' },
            { label: 'Prépa', value: commandes.filter(c => c.statut === 'preparation').length, color: 'bg-yellow-500', icon: 'fa-clock' },
            { label: 'Expédié', value: commandes.filter(c => c.statut === 'expedie').length, color: 'bg-blue-500', icon: 'fa-shipping-fast' },
            { label: 'Transit', value: commandes.filter(c => c.statut === 'en_transit').length, color: 'bg-purple-500', icon: 'fa-truck' },
            { label: 'Livré', value: commandes.filter(c => c.statut === 'livre').length, color: 'bg-green-500', icon: 'fa-check-circle' },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-2xl brown-shadow p-4 text-center">
              <i className={`fas ${s.icon} text-lg mb-2 ${s.color.replace('bg-', 'text-')}`}></i>
              <p className="text-2xl font-bold text-brown-dark">{s.value}</p>
              <p className="text-brown/50 text-xs">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Commandes */}
        <div className="bg-white rounded-2xl brown-shadow p-6 mb-8">
          <h2 className="font-serif text-lg font-bold text-brown-dark mb-4 flex items-center gap-2">
            <i className="fas fa-list-check text-gold"></i> Commandes ({commandes.length})
          </h2>
          {/* Barre de recherche */}
          <div className="mb-4 relative">
            <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-brown/30 text-xs"></i>
            <input
              type="text"
              value={searchColis}
              onChange={e => setSearchColis(e.target.value)}
              onFocus={() => setShowColisSuggestions(true)}
              placeholder="Rechercher par numéro de colis, nom client ou email..."
              className="w-full bg-beige border border-brown-light/20 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-gold"
            />
            {showColisSuggestions && searchColis.trim() && filteredCommandes.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-2xl border border-brown-light/10 overflow-hidden z-50 max-h-48 overflow-y-auto">
                {filteredCommandes.map(cmd => (
                  <button
                    key={cmd.numeroColis}
                    onClick={() => { setSelectedColis(cmd); setSearchColis(`${cmd.numeroColis} - ${cmd.nomClient}`); setShowColisSuggestions(false); }}
                    className="w-full text-left px-4 py-2.5 text-sm hover:bg-beige transition-colors border-b border-brown-light/5 last:border-0"
                  >
                    <span className="font-mono font-bold text-brown-dark text-xs">{cmd.numeroColis}</span>
                    <span className="text-brown/60 text-xs ml-2">{cmd.nomClient}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ml-2 font-medium ${statutColor(cmd.statut)}`}>{statutLabel(cmd.statut)}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          {/* Fiche commande sélectionnée */}
          {selectedColis && (
            <div className="bg-beige rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className="font-mono text-lg font-bold text-brown-dark">{selectedColis.numeroColis}</span>
                  <p className="text-brown/60 text-sm">{selectedColis.nomClient} • {new Date(selectedColis.dateCommande).toLocaleDateString()}</p>
                </div>
                <select
                  value={selectedColis.statut}
                  onChange={e => handleUpdate(selectedColis.numeroColis, e.target.value)}
                  className={`text-xs px-3 py-1.5 rounded-full border font-bold ${statutColor(selectedColis.statut)}`}
                >
                  <option value="preparation">Préparation</option>
                  <option value="expedie">Expédié</option>
                  <option value="en_transit">Transit</option>
                  <option value="livre">Livré</option>
                </select>
              </div>
              <div className="flex items-center gap-0 overflow-x-auto pb-1">
                {selectedColis.etapes.map((e: { statut: string; date: string }, i: number) => (
                  <div key={i} className="flex items-center flex-shrink-0">
                    <div className={`w-4 h-4 rounded-full flex items-center justify-center ${i === selectedColis.etapes.length - 1 ? 'bg-gold text-white' : 'bg-brown-light/30'}`}>
                      {i === selectedColis.etapes.length - 1 ? <i className="fas fa-check text-[8px]"></i> : <span className="text-[8px] font-bold">{i + 1}</span>}
                    </div>
                    <div className="ml-2 mr-1">
                      <p className="text-xs font-medium text-brown-dark">{e.statut}</p>
                      <p className="text-[10px] text-brown/40">{new Date(e.date).toLocaleDateString()}</p>
                    </div>
                    {i < selectedColis.etapes.length - 1 && <div className="w-8 h-0.5 bg-brown-light/20 mx-1"></div>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Fournisseurs */}
        <FournisseursManager />

        {/* Stocks - Gestion complete */}
        <StockManager />
      </div>
    </div>
  );
}
