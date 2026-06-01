import { useState, useEffect } from 'react';
import { useUser } from '../context/UserContext';
import { getSuiviByEmail } from '../services/suiviDatabase';

export default function AccountDashboard({ onBack, onLogout }: { onBack: () => void; onLogout: () => void }) {
  const { currentUser, updateUser, logout } = useUser();
  const [activeTab, setActiveTab] = useState('infos');

  // Infos personnelles
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  // Adresse
  const [adresse, setAdresse] = useState('');
  const [complement, setComplement] = useState('');
  const [codePostal, setCodePostal] = useState('');
  const [ville, setVille] = useState('');
  const [pays, setPays] = useState('France');

  useEffect(() => {
    if (currentUser) {
      setNom(currentUser.nom);
      setPrenom(currentUser.prenom);
      setEmail(currentUser.email);
      setAdresse(currentUser.adresse || '');
      setComplement(currentUser.complement || '');
      setCodePostal(currentUser.codePostal || '');
      setVille(currentUser.ville || '');
      setPays(currentUser.pays || 'France');
    }
  }, [currentUser]);

  const [saved, setSaved] = useState(false);

  const handleSaveInfos = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    const updates: Partial<typeof currentUser> = { nom, prenom, email };
    if (newPassword) {
      updates.password = newPassword;
    }
    updateUser(currentUser.email, updates);
    setPassword('');
    setNewPassword('');
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleSaveAdresse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    updateUser(currentUser.email, { adresse, complement, codePostal, ville, pays });
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleLogout = () => {
    logout();
    onLogout();
  };

  const tabs = [
    { key: 'infos', label: 'Mes informations', icon: 'fa-user-circle' },
    { key: 'adresse', label: 'Mon adresse', icon: 'fa-map-marker-alt' },
    { key: 'commandes', label: 'Mes commandes', icon: 'fa-box' },
    { key: 'avoirs', label: 'Mes avoirs', icon: 'fa-wallet' },
    { key: 'reductions', label: 'Bons de reduction', icon: 'fa-ticket-alt' },
  ];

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

      <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        {/* Bienvenue */}
        <div className="bg-white rounded-2xl p-6 md:p-8 brown-shadow mb-8">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gold/10 rounded-full flex items-center justify-center text-2xl text-gold">
              <i className="fas fa-user-circle"></i>
            </div>
            <div>
              <h1 className="font-serif text-2xl font-bold text-brown-dark">
                Bonjour, {prenom} {nom}
              </h1>
              <p className="text-brown/50 text-sm">Bienvenue dans votre espace personnel</p>
            </div>
            <button
              onClick={handleLogout}
              className="ml-auto flex items-center gap-2 text-brown/50 hover:text-red-400 transition-colors text-sm font-medium"
            >
              <i className="fas fa-sign-out-alt"></i>
              <span className="hidden sm:inline">Deconnexion</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <nav className="bg-white rounded-2xl brown-shadow p-2 space-y-1">
              {tabs.map(tab => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                    activeTab === tab.key
                      ? 'bg-brown-dark text-beige-light shadow-md'
                      : 'text-brown/60 hover:text-brown-dark hover:bg-beige'
                  }`}
                >
                  <i className={`fas ${tab.icon} w-5 text-center`}></i>
                  {tab.label}
                </button>
              ))}

              {/* Deconnexion mobile */}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-50 transition-all lg:hidden"
              >
                <i className="fas fa-sign-out-alt w-5 text-center"></i>
                Deconnexion
              </button>
            </nav>
          </div>

          {/* Content */}
          <div className="lg:col-span-3 space-y-6">
            {saved && (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-green-700 text-sm animate-fade-in-up flex items-center gap-2">
                <i className="fas fa-check-circle"></i>
                Informations enregistrees avec succes !
              </div>
            )}

            {/* ===== MES INFORMATIONS ===== */}
            {activeTab === 'infos' && (
              <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
                <h2 className="font-serif text-xl font-bold text-brown-dark mb-6 flex items-center gap-2">
                  <i className="fas fa-user-circle text-gold"></i>
                  Mes informations personnelles
                </h2>

                <form onSubmit={handleSaveInfos} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-brown-dark mb-1.5">Nom</label>
                      <input
                        type="text"
                        value={nom}
                        onChange={e => setNom(e.target.value)}
                        className="w-full bg-beige border border-brown-light/20 rounded-xl px-4 py-3 text-brown-dark text-sm focus:outline-none focus:border-gold transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-brown-dark mb-1.5">Prenom</label>
                      <input
                        type="text"
                        value={prenom}
                        onChange={e => setPrenom(e.target.value)}
                        className="w-full bg-beige border border-brown-light/20 rounded-xl px-4 py-3 text-brown-dark text-sm focus:outline-none focus:border-gold transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-brown-dark mb-1.5">Adresse email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="w-full bg-beige border border-brown-light/20 rounded-xl px-4 py-3 text-brown-dark text-sm focus:outline-none focus:border-gold transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-brown-dark mb-1.5">Mot de passe actuel</label>
                      <input
                        type="password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-beige border border-brown-light/20 rounded-xl px-4 py-3 text-brown-dark text-sm focus:outline-none focus:border-gold transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-brown-dark mb-1.5">Nouveau mot de passe</label>
                      <input
                        type="password"
                        value={newPassword}
                        onChange={e => setNewPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full bg-beige border border-brown-light/20 rounded-xl px-4 py-3 text-brown-dark text-sm focus:outline-none focus:border-gold transition-all"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="bg-brown-dark text-beige-light px-8 py-3 rounded-xl font-medium hover:bg-brown transition-all duration-300 hover:shadow-lg hover:shadow-brown/20"
                  >
                    <i className="fas fa-save mr-2"></i>
                    Enregistrer les modifications
                  </button>
                </form>
              </div>
            )}

            {/* ===== MON ADRESSE ===== */}
            {activeTab === 'adresse' && (
              <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
                <h2 className="font-serif text-xl font-bold text-brown-dark mb-6 flex items-center gap-2">
                  <i className="fas fa-map-marker-alt text-gold"></i>
                  Mon adresse de livraison
                </h2>

                <form onSubmit={handleSaveAdresse} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-brown-dark mb-1.5">Adresse</label>
                    <input
                      type="text"
                      value={adresse}
                      onChange={e => setAdresse(e.target.value)}
                      className="w-full bg-beige border border-brown-light/20 rounded-xl px-4 py-3 text-brown-dark text-sm focus:outline-none focus:border-gold transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-brown-dark mb-1.5">Complement d'adresse</label>
                    <input
                      type="text"
                      value={complement}
                      onChange={e => setComplement(e.target.value)}
                      placeholder="Appartement, etage, batiment..."
                      className="w-full bg-beige border border-brown-light/20 rounded-xl px-4 py-3 text-brown-dark text-sm focus:outline-none focus:border-gold transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-brown-dark mb-1.5">Code postal</label>
                      <input
                        type="text"
                        value={codePostal}
                        onChange={e => setCodePostal(e.target.value)}
                        className="w-full bg-beige border border-brown-light/20 rounded-xl px-4 py-3 text-brown-dark text-sm focus:outline-none focus:border-gold transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-brown-dark mb-1.5">Ville</label>
                      <input
                        type="text"
                        value={ville}
                        onChange={e => setVille(e.target.value)}
                        className="w-full bg-beige border border-brown-light/20 rounded-xl px-4 py-3 text-brown-dark text-sm focus:outline-none focus:border-gold transition-all"
                      />
                    </div>
                    <div className="col-span-2 sm:col-span-1">
                      <label className="block text-sm font-medium text-brown-dark mb-1.5">Pays</label>
                      <input
                        type="text"
                        value={pays}
                        onChange={e => setPays(e.target.value)}
                        className="w-full bg-beige border border-brown-light/20 rounded-xl px-4 py-3 text-brown-dark text-sm focus:outline-none focus:border-gold transition-all"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="bg-brown-dark text-beige-light px-8 py-3 rounded-xl font-medium hover:bg-brown transition-all duration-300 hover:shadow-lg hover:shadow-brown/20"
                  >
                    <i className="fas fa-save mr-2"></i>
                    Enregistrer l'adresse
                  </button>
                </form>
              </div>
            )}

            {/* ===== MES COMMANDES ===== */}
            {activeTab === 'commandes' && (
              <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
                <h2 className="font-serif text-xl font-bold text-brown-dark mb-6 flex items-center gap-2">
                  <i className="fas fa-box text-gold"></i>
                  Historique et detail de mes commandes
                </h2>

                {(() => {
                  const commandes = currentUser ? getSuiviByEmail(currentUser.email) : [];
                  
                  if (commandes.length === 0) {
                    return (
                      <div className="text-center py-12 text-brown/40">
                        <div className="w-20 h-20 bg-beige rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                          <i className="fas fa-inbox"></i>
                        </div>
                        <p className="font-medium text-brown/60">Aucune commande pour le moment</p>
                        <p className="text-sm mt-1">Vos commandes apparaitront ici</p>
                      </div>
                    );
                  }

                  return (
                    <div className="space-y-4">
                      {commandes.map((cmd, i) => (
                        <div key={i} className="border border-brown-light/10 rounded-xl p-4">
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <p className="text-xs text-brown/50">Commande du {new Date(cmd.dateCommande).toLocaleDateString()}</p>
                              <p className="font-mono text-sm font-bold text-brown-dark">{cmd.numeroColis}</p>
                            </div>
                            <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${
                              cmd.statut === 'livre' ? 'bg-green-100 text-green-700 border-green-200' :
                              cmd.statut === 'en_transit' ? 'bg-purple-100 text-purple-700 border-purple-200' :
                              cmd.statut === 'expedie' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                              'bg-yellow-100 text-yellow-700 border-yellow-200'
                            }`}>
                              {cmd.statut === 'preparation' && 'En preparation'}
                              {cmd.statut === 'expedie' && 'Expedie'}
                              {cmd.statut === 'en_transit' && 'En transit'}
                              {cmd.statut === 'livre' && 'Livre'}
                            </span>
                          </div>

                          {/* Timeline */}
                          <div className="space-y-2">
                            {cmd.etapes.map((etape, j) => (
                              <div key={j} className="flex items-center gap-2 text-xs">
                                <div className={`w-2 h-2 rounded-full ${
                                  j === cmd.etapes.length - 1 ? 'bg-gold' : 'bg-brown-light/30'
                                }`}></div>
                                <span className="text-brown/70">{etape.statut}</span>
                                <span className="text-brown/40">— {new Date(etape.date).toLocaleString()}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </div>
            )}

            {/* ===== MES AVOIRS ===== */}
            {activeTab === 'avoirs' && (
              <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
                <h2 className="font-serif text-xl font-bold text-brown-dark mb-6 flex items-center gap-2">
                  <i className="fas fa-wallet text-gold"></i>
                  Mes avoirs
                </h2>

                <div className="text-center py-8">
                  <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl ${(currentUser?.avoirs || 0) > 0 ? 'bg-green-50 text-green-500' : 'bg-beige text-brown/30'}`}>
                    <i className="fas fa-coins"></i>
                  </div>
                  <p className={`text-xl font-bold ${(currentUser?.avoirs || 0) > 0 ? 'text-green-600' : 'text-brown/60'}`}>
                    {(currentUser?.avoirs || 0).toFixed(2)} €
                  </p>
                  <p className="text-brown/50 text-sm mt-1">
                    {(currentUser?.avoirs || 0) > 0 ? 'Avoir disponible sur votre prochaine commande.' : 'Solde actuel'}
                  </p>
                </div>
              </div>
            )}

            {/* ===== BONS DE REDUCTION ===== */}
            {activeTab === 'reductions' && (
              <div className="bg-white rounded-2xl brown-shadow p-6 md:p-8">
                <h2 className="font-serif text-xl font-bold text-brown-dark mb-6 flex items-center gap-2">
                  <i className="fas fa-ticket-alt text-gold"></i>
                  Mes bons de reduction
                </h2>

                {currentUser && currentUser.bonsReduction && currentUser.bonsReduction.length > 0 ? (
                  <div className="space-y-3 mb-8">
                    {currentUser.bonsReduction.map((bon, i) => (
                      <div key={i} className={`p-4 rounded-xl border-2 ${bon.actif ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200 opacity-50'}`}>
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="font-mono font-bold text-brown-dark text-lg">{bon.code}</span>
                            <span className={`ml-2 text-xs px-2 py-0.5 rounded-full ${bon.actif ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                              {bon.actif ? 'Actif' : 'Utilise'}
                            </span>
                          </div>
                          <span className="font-bold text-brown-dark text-lg">-{bon.valeur}{bon.type === 'pourcentage' ? '%' : '€'}</span>
                        </div>
                        <p className="text-brown/50 text-xs mt-2">
                          {bon.actif ? 'Utilisable lors de votre prochaine commande dans le panier.' : 'Ce bon a deja ete utilise.'}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 text-brown/40">
                    <div className="w-20 h-20 bg-beige rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                      <i className="fas fa-percent"></i>
                    </div>
                    <p className="font-medium text-brown/60">Aucun bon de reduction actif</p>
                    <p className="text-sm mt-1">Vos codes promo apparaitront ici</p>
                  </div>
                )}

                {/* Champ code promo */}
                <div className="mt-8 p-5 bg-beige rounded-xl">
                  <p className="text-sm font-medium text-brown-dark mb-3">Vous avez un code promo ?</p>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      placeholder="Entrez votre code"
                      className="flex-1 bg-white border border-brown-light/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold transition-all"
                    />
                    <button className="bg-brown-dark text-beige-light px-6 py-3 rounded-xl font-medium hover:bg-brown transition-all text-sm">
                      Appliquer
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
