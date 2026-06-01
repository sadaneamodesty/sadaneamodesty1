import { useState } from 'react';
import { getAllClients, getClientCount } from '../services/clientDatabase';
import { addPromo, getActivePromos, removePromo } from '../services/promoDatabase';
import { getAllSuivis, updateSuivi, removeSuivi } from '../services/suiviDatabase';
import { useUser } from '../context/UserContext';
import emailjs from '@emailjs/browser';

const SERVICE_ID = 'service_650yvw9';
const TEMPLATE_ID = 'template_contact';
const PUBLIC_KEY = 'ecCuVI5tsLYI-02Jh';

function PromoManager() {
  const [promoCode, setPromoCode] = useState('');
  const [promoValue, setPromoValue] = useState(25);
  const [promoExpiration, setPromoExpiration] = useState('');
  const [promoDesc, setPromoDesc] = useState('');
  const [promoMsg, setPromoMsg] = useState('');
  const promos = getActivePromos();

  const handleAddPromo = () => {
    if (!promoCode.trim() || promoValue <= 0) return;
    addPromo({ code: promoCode.trim().toUpperCase(), valeur: promoValue, type: 'pourcentage', actif: true, dateExpiration: promoExpiration || undefined, description: promoDesc });
    setPromoCode(''); setPromoValue(25); setPromoExpiration(''); setPromoDesc('');
    setPromoMsg('Code promo ajouté avec succès !');
    setTimeout(() => setPromoMsg(''), 3000);
  };
  const handleRemove = (code: string) => { removePromo(code); setPromoMsg('Code promo supprimé.'); setTimeout(() => setPromoMsg(''), 3000); };

  return (
    <div className="bg-white rounded-2xl brown-shadow p-6 mb-8">
      <h2 className="font-serif text-lg font-bold text-brown-dark mb-4"><i className="fas fa-ticket-alt text-gold mr-2"></i>Gérer les codes promo globaux</h2>
      {promoMsg && <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm">{promoMsg}</div>}
      {promos.length > 0 && (
        <div className="mb-6"><p className="text-sm font-medium text-brown-dark mb-2">Codes actifs :</p>
          <div className="space-y-2">{promos.filter((p: { actif: boolean }) => p.actif).map((p: { code: string; valeur: number; dateExpiration?: string; description?: string }) => (<div key={p.code} className="flex items-center justify-between bg-beige rounded-xl px-4 py-2"><div><span className="font-bold text-brown-dark">{p.code}</span><span className="text-brown/60 text-sm ml-2">-{p.valeur}%</span>{p.dateExpiration && <span className="text-red-400 text-xs ml-2">Expire le {new Date(p.dateExpiration).toLocaleDateString()}</span>}{p.description && <span className="text-brown/40 text-xs block">{p.description}</span>}</div><button onClick={() => handleRemove(p.code)} className="text-red-400 hover:text-red-500 text-sm"><i className="fas fa-trash-alt"></i></button></div>))}</div></div>)}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3"><div><label className="block text-xs text-brown/60 mb-1">Code</label><input type="text" value={promoCode} onChange={e => setPromoCode(e.target.value)} placeholder="Ex: ETE25" className="w-full bg-beige border border-brown-light/20 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-gold" /></div><div><label className="block text-xs text-brown/60 mb-1">Réduction (%)</label><input type="number" value={promoValue} onChange={e => setPromoValue(Number(e.target.value))} className="w-full bg-beige border border-brown-light/20 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-gold" /></div><div><label className="block text-xs text-brown/60 mb-1">Expiration (optionnel)</label><input type="date" value={promoExpiration} onChange={e => setPromoExpiration(e.target.value)} className="w-full bg-beige border border-brown-light/20 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-gold" /></div><div><label className="block text-xs text-brown/60 mb-1">Description</label><input type="text" value={promoDesc} onChange={e => setPromoDesc(e.target.value)} placeholder="Ex: -25% sur les abayas" className="w-full bg-beige border border-brown-light/20 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-gold" /></div></div>
      <button onClick={handleAddPromo} className="bg-brown-dark text-beige-light px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-brown transition-colors"><i className="fas fa-plus mr-2"></i>Ajouter ce code</button>
    </div>
  );
}

function AvoirManager() {
  const { addAvoir } = useUser();
  const [selectedEmail, setSelectedEmail] = useState('');
  const [selectedName, setSelectedName] = useState('');
  const [montant, setMontant] = useState('10.00');
  const [msg, setMsg] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const savedUsers = localStorage.getItem('sadanea-users');
  const allUsers = savedUsers ? JSON.parse(savedUsers) : [];
  const comptes = allUsers.filter((u: { email: string }) => u.email);
  const filteredComptes = searchTerm.trim() ? comptes.filter((c: { email: string; prenom?: string; nom?: string }) => c.email.toLowerCase().includes(searchTerm.toLowerCase()) || (c.prenom || '').toLowerCase().includes(searchTerm.toLowerCase()) || (c.nom || '').toLowerCase().includes(searchTerm.toLowerCase())) : comptes;

  const handleSelectClient = (email: string, name: string) => { setSelectedEmail(email); setSelectedName(name); setSearchTerm(name); setShowSuggestions(false); };
  const handleAddAvoir = () => { const val = parseFloat(montant.replace(',', '.')); if (!selectedEmail || isNaN(val) || val <= 0) return; addAvoir(selectedEmail, val); setMsg(`Avoir de ${val.toFixed(2)}€ ajouté à ${selectedEmail}`); setMontant('10.00'); setSelectedEmail(''); setSelectedName(''); setSearchTerm(''); setTimeout(() => setMsg(''), 3000); };
  const handleRemoveAvoir = (email: string) => { const su = localStorage.getItem('sadanea-users'); const au = su ? JSON.parse(su) : []; const uu = au.map((u: { email: string; avoirs?: number }) => u.email === email ? { ...u, avoirs: 0 } : u); localStorage.setItem('sadanea-users', JSON.stringify(uu)); setMsg(`Avoir de ${email} supprimé (remis à 0€).`); setSelectedEmail(''); setSelectedName(''); setSearchTerm(''); setRefreshKey(k => k + 1); setTimeout(() => setMsg(''), 3000); };

  return (
    <div className="bg-white rounded-2xl brown-shadow p-6 mb-8">
      <h2 className="font-serif text-lg font-bold text-brown-dark mb-4"><i className="fas fa-coins text-gold mr-2"></i>Gérer les avoirs clients</h2>
      {msg && <div className="mb-4 p-3 bg-green-50 rounded-xl text-green-700 text-sm">{msg}</div>}
      <div className="mb-4"><label className="block text-xs text-brown/60 mb-1">Rechercher un client</label>
        <div className="relative"><i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-brown/30 text-xs"></i><input type="text" value={searchTerm} onChange={e => { setSearchTerm(e.target.value); setShowSuggestions(true); if (selectedEmail && e.target.value !== selectedName) { setSelectedEmail(''); setSelectedName(''); } }} onFocus={() => setShowSuggestions(true)} placeholder="Tapez le nom, prénom ou email du client..." className="w-full bg-beige border border-brown-light/20 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-gold" />
          {showSuggestions && searchTerm.trim() && filteredComptes.length > 0 && (<div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-2xl border border-brown-light/10 overflow-hidden z-50 max-h-48 overflow-y-auto">{filteredComptes.map((c: { email: string; prenom?: string; nom?: string }) => (<button key={c.email} onClick={() => handleSelectClient(c.email, `${c.prenom || ''} ${c.nom || ''} (${c.email})`)} className={`w-full text-left px-4 py-2.5 text-sm hover:bg-beige transition-colors border-b border-brown-light/5 last:border-0 ${selectedEmail === c.email ? 'bg-gold/10 text-brown-dark font-medium' : 'text-brown-dark'}`}><span className="font-medium">{c.prenom} {c.nom}</span><span className="text-brown/50 text-xs ml-2">{c.email}</span></button>))}</div>)}</div>
        {selectedEmail && <p className="text-green-600 text-xs mt-1 flex items-center gap-1"><i className="fas fa-check-circle"></i> Client sélectionné : {selectedName}</p>}
      </div>
      <div className="flex gap-3 items-end mb-6"><div className="w-28"><label className="block text-xs text-brown/60 mb-1">Montant (€)</label><input type="text" inputMode="decimal" value={montant} onChange={e => setMontant(e.target.value)} placeholder="0.00" className="w-full bg-beige border border-brown-light/20 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-gold" /></div><button onClick={handleAddAvoir} disabled={!selectedEmail} className="bg-brown-dark text-beige-light px-5 py-2 rounded-xl text-sm font-medium hover:bg-brown transition-colors disabled:opacity-30"><i className="fas fa-plus mr-1"></i>Ajouter l'avoir</button></div>
      {comptes.filter((u: { avoirs?: number }) => (u.avoirs || 0) > 0).length > 0 && (<div className="overflow-x-auto max-h-48 overflow-y-auto mb-4"><p className="text-xs text-brown/50 mb-2 font-medium">Clients avec avoirs actifs :</p><table className="w-full text-sm"><thead><tr className="text-left text-brown/50 border-b sticky top-0 bg-white"><th className="pb-2 pr-3 font-medium">Client</th><th className="pb-2 pr-3 font-medium">Email</th><th className="pb-2 font-medium text-center">Avoir</th><th className="pb-2 font-medium text-center">Supprimer</th></tr></thead><tbody>{comptes.filter((u: { avoirs?: number }) => (u.avoirs || 0) > 0).map((u: { email: string; prenom?: string; nom?: string; avoirs?: number }) => (<tr key={u.email} className={`border-b border-brown-light/5 ${selectedEmail === u.email ? 'bg-gold/5' : ''}`}><td className="py-2 pr-3 text-brown-dark text-xs">{u.prenom} {u.nom}</td><td className="py-2 pr-3 text-brown/70 text-xs">{u.email}</td><td className="py-2 text-center"><span className="font-bold text-sm text-green-600">{(u.avoirs || 0).toFixed(2)}€</span></td><td className="py-2 text-center"><button onClick={() => handleRemoveAvoir(u.email)} className="text-red-400 hover:text-red-500 text-xs" title="Supprimer l'avoir"><i className="fas fa-trash-alt"></i></button></td></tr>))}</tbody></table></div>)}
    </div>
  );
}

function CommandesManager() {
  const [msg, setMsg] = useState('');
  const commandesRefresh = getAllSuivis();
  const handleUpdateStatut = (numeroColis: string, nouveauStatut: 'preparation' | 'expedie' | 'en_transit' | 'livre') => {
    const cmd = commandesRefresh.find((c: { numeroColis: string; statut: string; etapes: { date: string; statut: string; lieu: string }[] }) => c.numeroColis === numeroColis);
    if (!cmd) return;
    const labels: Record<string, string> = { preparation: 'En préparation', expedie: 'Colis expédié', en_transit: 'En transit', livre: 'Colis livré' };
    const order = ['preparation', 'expedie', 'en_transit', 'livre'];
    if (order.indexOf(nouveauStatut) <= order.indexOf(cmd.statut) && cmd.statut !== nouveauStatut) { setMsg('Impossible de revenir à un statut antérieur.'); setTimeout(() => setMsg(''), 3000); return; }
    updateSuivi(numeroColis, { statut: nouveauStatut, etapes: [...cmd.etapes, { date: new Date().toISOString(), statut: labels[nouveauStatut], lieu: nouveauStatut === 'livre' ? 'Domicile Client' : 'Sadanea Modesty - Lyon' }] });
    setMsg('Statut mis à jour !'); setTimeout(() => setMsg(''), 3000);
  };
  const handleDelete = (num: string) => { removeSuivi(num); setMsg('Commande supprimée.'); setTimeout(() => setMsg(''), 3000); };
  const statutColor = (s: string) => s === 'livre' ? 'bg-green-100 text-green-700' : s === 'en_transit' ? 'bg-purple-100 text-purple-700' : s === 'expedie' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700';

  return (
    <div className="bg-white rounded-2xl brown-shadow p-6 mb-8">
      <h2 className="font-serif text-lg font-bold text-brown-dark mb-4"><i className="fas fa-boxes text-gold mr-2"></i>Commandes récentes ({commandesRefresh.length})</h2>
      {msg && <div className="mb-4 p-3 bg-green-50 rounded-xl text-green-700 text-sm">{msg}</div>}
      {commandesRefresh.length === 0 ? <p className="text-brown/40 text-sm text-center py-6">Aucune commande pour le moment</p> : (
        <div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="text-left text-brown/50 border-b"><th className="pb-2 pr-3 font-medium">Colis</th><th className="pb-2 pr-3 font-medium">Client</th><th className="pb-2 pr-3 font-medium">Date</th><th className="pb-2 pr-3 font-medium">Statut</th><th className="pb-2 font-medium">Action</th></tr></thead><tbody>{commandesRefresh.map((cmd: { numeroColis: string; nomClient: string; dateCommande: string; statut: string }) => (<tr key={cmd.numeroColis} className="border-b border-brown-light/5"><td className="py-2 pr-3 font-mono text-xs text-brown-dark">{cmd.numeroColis}</td><td className="py-2 pr-3 text-brown/70">{cmd.nomClient}</td><td className="py-2 pr-3 text-brown/40 text-xs">{new Date(cmd.dateCommande).toLocaleDateString()}</td><td className="py-2 pr-3"><select value={cmd.statut} onChange={(e) => handleUpdateStatut(cmd.numeroColis, e.target.value as 'preparation' | 'expedie' | 'en_transit' | 'livre')} className={`text-xs px-2 py-1 rounded-full border font-medium ${statutColor(cmd.statut)}`}><option value="preparation">Préparation</option><option value="expedie">Expédié</option><option value="en_transit">Transit</option><option value="livre">Livré</option></select></td><td className="py-2"><button onClick={() => handleDelete(cmd.numeroColis)} className="text-red-400 hover:text-red-500 text-xs"><i className="fas fa-trash-alt"></i></button></td></tr>))}</tbody></table></div>)}
    </div>
  );
}

export default function AdminPage({ onBack }: { onBack: () => void }) {
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const clients = getAllClients();
  const [clientSearch, setClientSearch] = useState('');
  const [selectedClient, setSelectedClient] = useState<{ email: string; prenom?: string; nom?: string; source: string; date: string } | null>(null);
  const [showClientSuggestions, setShowClientSuggestions] = useState(false);
  const filteredClients = clientSearch.trim() ? clients.filter(c => c.email.toLowerCase().includes(clientSearch.toLowerCase()) || (c.prenom || '').toLowerCase().includes(clientSearch.toLowerCase()) || (c.nom || '').toLowerCase().includes(clientSearch.toLowerCase())) : clients;

  const handleLogin = (e: React.FormEvent) => { e.preventDefault(); if (password === import.meta.env.VITE_ADMIN_PASSWORD) { setAuthenticated(true); setError(''); } else { setError('Mot de passe incorrect'); } };
  const handleSendCampaign = async (e: React.FormEvent) => {
    e.preventDefault(); if (!subject || !message || clients.length === 0) return; setSending(true); let sc = 0, fc = 0;
    for (const client of clients) { try { await emailjs.send(SERVICE_ID, TEMPLATE_ID, { to_name: client.prenom || client.email.split('@')[0], to_email: client.email, from_name: 'Sadanea Modesty', reply_to: 'sadaneamodesty@gmail.com', client_nom: client.nom || '', client_prenom: client.prenom || '', client_email: client.email, client_telephone: '', client_message: message }, PUBLIC_KEY); sc++; await new Promise(r => setTimeout(r, 400)); } catch (err) { fc++; } }
    setSending(false); setSent(true); setSubject(''); setMessage(''); setTimeout(() => setSent(false), 5000);
  };

  if (!authenticated) return (
    <div className="min-h-screen bg-beige-light flex items-center justify-center p-4"><div className="bg-white rounded-2xl brown-shadow p-8 max-w-sm w-full"><div className="text-center mb-6"><div className="w-14 h-14 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-3 text-xl text-gold"><i className="fas fa-lock"></i></div><h2 className="font-serif text-xl font-bold text-brown-dark">Administration</h2><p className="text-brown/50 text-sm">Campagne email clients</p></div><form onSubmit={handleLogin} className="space-y-4"><div><label className="block text-sm font-medium text-brown-dark mb-1.5">Mot de passe</label><input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Mot de passe admin" className="w-full bg-beige border border-brown-light/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold" /></div>{error && <p className="text-red-400 text-sm">{error}</p>}<button type="submit" className="w-full bg-brown-dark text-beige-light py-3 rounded-xl font-medium hover:bg-brown transition-colors">Accéder</button><button type="button" onClick={onBack} className="w-full text-brown/40 text-sm hover:text-brown">Retour au site</button></form></div></div>
  );

  return (
    <div className="min-h-screen bg-beige-light"><div className="bg-white shadow-sm"><div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between"><button onClick={onBack} className="flex items-center gap-2 text-brown-dark hover:text-brown font-medium"><i className="fas fa-arrow-left"></i> Retour</button><h1 className="font-bold text-brown-dark">Campagne Email</h1><div className="w-20"></div></div></div>
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl brown-shadow p-6 mb-8"><div className="grid grid-cols-3 gap-4 text-center"><div><p className="text-3xl font-bold text-brown-dark">{getClientCount()}</p><p className="text-brown/50 text-xs">Clients dans la base</p></div><div><p className="text-3xl font-bold text-brown-dark">{clients.filter(c => c.source === 'compte').length}</p><p className="text-brown/50 text-xs">Comptes créés</p></div><div><p className="text-3xl font-bold text-brown-dark">{clients.filter(c => c.source === 'newsletter').length}</p><p className="text-brown/50 text-xs">Newsletter</p></div></div></div>
        <div className="bg-white rounded-2xl brown-shadow p-6 mb-8"><h2 className="font-serif text-lg font-bold text-brown-dark mb-4"><i className="fas fa-users text-gold mr-2"></i>Liste des clients ({clients.length})</h2><div className="mb-4 relative"><i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-brown/30 text-xs"></i><input type="text" value={clientSearch} onChange={e => { setClientSearch(e.target.value); setSelectedClient(null); }} onFocus={() => setShowClientSuggestions(true)} placeholder="Rechercher par email, nom ou prénom..." className="w-full bg-beige border border-brown-light/20 rounded-xl pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-gold" />{showClientSuggestions && clientSearch.trim() && filteredClients.length > 0 && (<div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-2xl border border-brown-light/10 overflow-hidden z-50 max-h-48 overflow-y-auto">{filteredClients.map(c => (<button key={c.email} onClick={() => { setSelectedClient(c); setClientSearch(`${c.prenom || ''} ${c.nom || ''} (${c.email})`); setShowClientSuggestions(false); }} className="w-full text-left px-4 py-2.5 text-sm hover:bg-beige transition-colors border-b border-brown-light/5 last:border-0"><span className="font-medium text-brown-dark">{c.prenom} {c.nom}</span><span className="text-brown/50 text-xs ml-2">{c.email}</span><span className={`text-xs px-2 py-0.5 rounded-full ml-2 ${c.source === 'compte' ? 'bg-green-100 text-green-700' : c.source === 'popup' ? 'bg-gold/20 text-brown' : 'bg-beige text-brown/60'}`}>{c.source}</span></button>))}</div>)}</div>{selectedClient && (<div className="bg-beige rounded-2xl p-5"><div className="grid grid-cols-2 gap-4 text-sm"><div><p className="text-brown/50 text-xs mb-0.5">Nom</p><p className="text-brown-dark font-medium">{selectedClient.prenom || '-'} {selectedClient.nom || '-'}</p></div><div><p className="text-brown/50 text-xs mb-0.5">Email</p><p className="text-brown-dark font-medium">{selectedClient.email}</p></div><div><p className="text-brown/50 text-xs mb-0.5">Source</p><span className={`text-xs px-2 py-0.5 rounded-full ${selectedClient.source === 'compte' ? 'bg-green-100 text-green-700' : selectedClient.source === 'popup' ? 'bg-gold/20 text-brown' : 'bg-beige text-brown/60'}`}>{selectedClient.source}</span></div><div><p className="text-brown/50 text-xs mb-0.5">Date d'inscription</p><p className="text-brown-dark font-medium">{new Date(selectedClient.date).toLocaleDateString()}</p></div></div></div>)}</div>
        <AvoirManager />
<CommandesManager />
        <PromoManager />
        <div className="bg-white rounded-2xl brown-shadow p-6 mt-8"><h2 className="font-serif text-lg font-bold text-brown-dark mb-4"><i className="fas fa-paper-plane text-gold mr-2"></i>Envoyer une campagne</h2>{sent && (<div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm flex items-center gap-2"><i className="fas fa-check-circle"></i>Campagne envoyée à {clients.length} clients !</div>)}<form onSubmit={handleSendCampaign} className="space-y-4"><div><label className="block text-sm font-medium text-brown-dark mb-1.5">Sujet de l'email</label><input type="text" value={subject} onChange={e => setSubject(e.target.value)} placeholder="Ex: Nouvelle collection disponible !" required className="w-full bg-beige border border-brown-light/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold" /></div><div><label className="block text-sm font-medium text-brown-dark mb-1.5">Message</label><textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Écrivez votre message promotionnel..." rows={5} required className="w-full bg-beige border border-brown-light/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-gold resize-none"></textarea></div><button type="submit" disabled={sending || clients.length === 0} className="w-full bg-brown-dark text-beige-light py-3.5 rounded-xl font-medium hover:bg-brown transition-colors disabled:opacity-50 flex items-center justify-center gap-2">{sending ? (<><i className="fas fa-spinner fa-spin"></i>Envoi en cours...</>) : (<><i className="fas fa-paper-plane"></i>Envoyer à {clients.length} clients</>)}</button></form></div>
      </div>
    </div>
  );
}
