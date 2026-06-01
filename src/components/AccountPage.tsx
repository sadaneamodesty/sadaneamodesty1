import { useState } from 'react';
import { useUser } from '../context/UserContext';

type Tab = 'login' | 'register' | 'forgot';

export default function AccountPage({ onBack, onLoginSuccess }: { onBack: () => void; onLoginSuccess?: () => void }) {
  const { registerUser, loginUser } = useUser();
  const [tab, setTab] = useState<Tab>('login');

  // Login fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  // Register fields
  const [regFirstName, setRegFirstName] = useState('');
  const [regLastName, setRegLastName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');

  // Forgot password
  const [forgotEmail, setForgotEmail] = useState('');

  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!loginEmail || !loginPassword) {
      setMessage({ type: 'error', text: 'Veuillez remplir tous les champs.' });
      return;
    }
    const result = loginUser(loginEmail, loginPassword);
    if (result.success) {
      setMessage({ type: 'success', text: result.message });
      setTimeout(() => onLoginSuccess?.(), 800);
    } else {
      setMessage({ type: 'error', text: result.message });
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regFirstName || !regLastName || !regEmail || !regPassword) {
      setMessage({ type: 'error', text: 'Veuillez remplir tous les champs obligatoires.' });
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setMessage({ type: 'error', text: 'Les mots de passe ne correspondent pas.' });
      return;
    }
    if (regPassword.length < 8) {
      setMessage({ type: 'error', text: 'Le mot de passe doit contenir au moins 8 caractères.' });
      return;
    }
    if (!/[A-Z]/.test(regPassword)) {
      setMessage({ type: 'error', text: 'Le mot de passe doit contenir au moins une majuscule.' });
      return;
    }
    if (!/[0-9]/.test(regPassword)) {
      setMessage({ type: 'error', text: 'Le mot de passe doit contenir au moins un chiffre.' });
      return;
    }
    if (!/[!@#$%^&*(),.?":{}|<>._-]/.test(regPassword)) {
      setMessage({ type: 'error', text: 'Le mot de passe doit contenir au moins un caractère spécial (ex: . ! @ # $ %).' });
      return;
    }
    const result = await registerUser({
      nom: regLastName,
      prenom: regFirstName,
      email: regEmail,
      password: regPassword,
      adresse: '',
      complement: '',
      codePostal: '',
      ville: '',
      pays: 'France',
      commandes: [],
      avoirs: 0,
      bonsReduction: [],
    });
    if (result.success) {
      setMessage({ type: 'success', text: 'Compte cree avec succes ! Un email de bienvenue a ete envoye. Redirection...' });
      setRegFirstName('');
      setRegLastName('');
      setRegEmail('');
      setRegPassword('');
      setRegConfirmPassword('');
      setTimeout(() => onLoginSuccess?.(), 1500);
    } else {
      setMessage({ type: 'error', text: result.message });
    }
  };

  const handleForgot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) {
      setMessage({ type: 'error', text: 'Veuillez saisir votre adresse email.' });
      return;
    }
    setMessage({ type: 'success', text: 'Un email de reinitialisation a ete envoye a ' + forgotEmail });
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
          <h1 className="text-xl" style={{ fontFamily: "'Aref Ruqaa', serif" }}>
            <span className="text-brown-dark font-bold tracking-wider">
              <span className="text-gold">✦</span> Sadanea
            </span>
            <span className="block text-sm text-gold tracking-[0.3em] uppercase">Modesty</span>
          </h1>
          <div className="w-20"></div>
        </div>
      </div>

      <div className="max-w-md mx-auto px-4 py-12 md:py-20">
        {/* Tabs */}
        <div className="flex bg-white rounded-2xl p-1.5 mb-8 brown-shadow-sm">
          {[
            { key: 'login' as Tab, label: 'Connexion', icon: 'fa-sign-in-alt' },
            { key: 'register' as Tab, label: 'Creer un compte', icon: 'fa-user-plus' },
          ].map(t => (
            <button
              key={t.key}
              onClick={() => { setTab(t.key); setMessage(null); }}
              className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all duration-300 flex items-center justify-center gap-2 ${
                tab === t.key
                  ? 'bg-brown-dark text-beige-light shadow-md'
                  : 'text-brown/60 hover:text-brown-dark'
              }`}
            >
              <i className={`fas ${t.icon} text-xs`}></i>
              {t.label}
            </button>
          ))}
        </div>

        {/* Message */}
        {message && (
          <div className={`mb-6 p-4 rounded-xl text-sm flex items-start gap-3 animate-fade-in-up ${
            message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'
          }`}>
            <i className={`fas ${message.type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'} mt-0.5`}></i>
            {message.text}
          </div>
        )}

        <div className="bg-white rounded-2xl p-6 md:p-8 brown-shadow">

          {/* ========== LOGIN ========== */}
          {tab === 'login' && (
            <>
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl text-gold">
                  <i className="fas fa-user-circle"></i>
                </div>
                <h2 className="font-serif text-2xl font-bold text-brown-dark">Bon retour parmi nous</h2>
                <p className="text-brown/50 text-sm mt-1">Connectez-vous a votre espace Sadanea</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-brown-dark mb-1.5">Adresse email</label>
                  <div className="relative">
                    <i className="fas fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-brown/30 text-sm"></i>
                    <input
                      type="email"
                      value={loginEmail}
                      onChange={e => setLoginEmail(e.target.value)}
                      placeholder="votre@email.com"
                      className="w-full bg-beige border border-brown-light/20 rounded-xl pl-10 pr-4 py-3 text-brown-dark placeholder-brown/30 text-sm focus:outline-none focus:border-gold transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-brown-dark mb-1.5">Mot de passe</label>
                  <div className="relative">
                    <i className="fas fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-brown/30 text-sm"></i>
                    <input
                      type="password"
                      value={loginPassword}
                      onChange={e => setLoginPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full bg-beige border border-brown-light/20 rounded-xl pl-10 pr-4 py-3 text-brown-dark placeholder-brown/30 text-sm focus:outline-none focus:border-gold transition-all"
                    />
                  </div>
                  <p className="text-brown/40 text-[10px] mt-1">8 caractères minimum, 1 majuscule, 1 chiffre, 1 caractère spécial (ex: . ! @)</p>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-2 text-brown/60 cursor-pointer">
                    <input type="checkbox" className="accent-gold rounded" />
                    Se souvenir de moi
                  </label>
                  <button
                    type="button"
                    onClick={() => { setTab('forgot'); setMessage(null); }}
                    className="text-gold hover:text-brown transition-colors font-medium"
                  >
                    Mot de passe oublie ?
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full bg-brown-dark text-beige-light py-3.5 rounded-xl font-medium hover:bg-brown transition-all duration-300 hover:shadow-lg hover:shadow-brown/20"
                >
                  <i className="fas fa-sign-in-alt mr-2"></i>
                  Se connecter
                </button>
              </form>
            </>
          )}

          {/* ========== REGISTER ========== */}
          {tab === 'register' && (
            <>
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl text-gold">
                  <i className="fas fa-sparkles"></i>
                </div>
                <h2 className="font-serif text-2xl font-bold text-brown-dark">Rejoignez-nous</h2>
                <p className="text-brown/50 text-sm mt-1">Creez votre compte Sadanea Modesty</p>
              </div>

              <form onSubmit={handleRegister} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-brown-dark mb-1.5">Prenom</label>
                    <input
                      type="text"
                      value={regFirstName}
                      onChange={e => setRegFirstName(e.target.value)}
                      placeholder="Prenom"
                      className="w-full bg-beige border border-brown-light/20 rounded-xl px-4 py-3 text-brown-dark placeholder-brown/30 text-sm focus:outline-none focus:border-gold transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-brown-dark mb-1.5">Nom</label>
                    <input
                      type="text"
                      value={regLastName}
                      onChange={e => setRegLastName(e.target.value)}
                      placeholder="Nom"
                      className="w-full bg-beige border border-brown-light/20 rounded-xl px-4 py-3 text-brown-dark placeholder-brown/30 text-sm focus:outline-none focus:border-gold transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-brown-dark mb-1.5">Adresse email</label>
                  <input
                    type="email"
                    value={regEmail}
                    onChange={e => setRegEmail(e.target.value)}
                    placeholder="votre@email.com"
                    className="w-full bg-beige border border-brown-light/20 rounded-xl px-4 py-3 text-brown-dark placeholder-brown/30 text-sm focus:outline-none focus:border-gold transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-brown-dark mb-1.5">Mot de passe</label>
                  <input
                    type="password"
                    value={regPassword}
                    onChange={e => setRegPassword(e.target.value)}
                    placeholder="8 caracteres minimum"
                    className="w-full bg-beige border border-brown-light/20 rounded-xl px-4 py-3 text-brown-dark placeholder-brown/30 text-sm focus:outline-none focus:border-gold transition-all"
                  />
                  <p className="text-brown/40 text-[10px] mt-1">8 caracteres minimum, 1 majuscule, 1 chiffre, 1 caractere special (ex: . ! @)</p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-brown-dark mb-1.5">Confirmer le mot de passe</label>
                  <input
                    type="password"
                    value={regConfirmPassword}
                    onChange={e => setRegConfirmPassword(e.target.value)}
                    placeholder="Confirmez votre mot de passe"
                    className="w-full bg-beige border border-brown-light/20 rounded-xl px-4 py-3 text-brown-dark placeholder-brown/30 text-sm focus:outline-none focus:border-gold transition-all"
                  />
                </div>

                <label className="flex items-start gap-2 text-xs text-brown/60 cursor-pointer">
                  <input type="checkbox" className="accent-gold rounded mt-0.5" />
                  J'accepte les conditions generales de vente et la politique de confidentialite
                </label>

                <button
                  type="submit"
                  className="w-full bg-brown-dark text-beige-light py-3.5 rounded-xl font-medium hover:bg-brown transition-all duration-300 hover:shadow-lg hover:shadow-brown/20"
                >
                  <i className="fas fa-user-plus mr-2"></i>
                  Creer mon compte
                </button>

                <p className="text-center text-brown/50 text-sm">
                  Deja un compte ?{' '}
                  <button type="button" onClick={() => { setTab('login'); setMessage(null); }} className="text-gold hover:text-brown font-medium">
                    Connectez-vous
                  </button>
                </p>
              </form>
            </>
          )}

          {/* ========== FORGOT PASSWORD ========== */}
          {tab === 'forgot' && (
            <>
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl text-gold">
                  <i className="fas fa-key"></i>
                </div>
                <h2 className="font-serif text-2xl font-bold text-brown-dark">Mot de passe oublie ?</h2>
                <p className="text-brown/50 text-sm mt-1">Saisissez votre email pour recevoir un lien de reinitialisation</p>
              </div>

              <form onSubmit={handleForgot} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-brown-dark mb-1.5">Adresse email</label>
                  <div className="relative">
                    <i className="fas fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-brown/30 text-sm"></i>
                    <input
                      type="email"
                      value={forgotEmail}
                      onChange={e => setForgotEmail(e.target.value)}
                      placeholder="votre@email.com"
                      className="w-full bg-beige border border-brown-light/20 rounded-xl pl-10 pr-4 py-3 text-brown-dark placeholder-brown/30 text-sm focus:outline-none focus:border-gold transition-all"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-brown-dark text-beige-light py-3.5 rounded-xl font-medium hover:bg-brown transition-all duration-300 hover:shadow-lg hover:shadow-brown/20"
                >
                  <i className="fas fa-paper-plane mr-2"></i>
                  Envoyer le lien
                </button>

                <button
                  type="button"
                  onClick={() => { setTab('login'); setMessage(null); }}
                  className="w-full text-center text-brown/50 hover:text-brown transition-colors text-sm"
                >
                  <i className="fas fa-arrow-left mr-1"></i>
                  Retour a la connexion
                </button>
              </form>
            </>
          )}
        </div>

        {/* Avantages */}
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          {[
            { icon: 'fa-truck-fast', text: 'Livraison offerte\ndes 100€' },
            { icon: 'fa-shield-alt', text: 'Paiement\nsecurise' },
            { icon: 'fa-rotate-left', text: 'Retours gratuits\n14 jours' },
          ].map(item => (
            <div key={item.icon} className="text-brown/40 text-xs">
              <i className={`fas ${item.icon} text-gold/60 text-lg mb-1 block`}></i>
              <span className="whitespace-pre-line">{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
