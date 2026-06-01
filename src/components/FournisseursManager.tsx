import { useState } from 'react';

interface Fournisseur {
  nom: string;
  contact: string;
  telephone: string;
  email: string;
  produits: string;
  delai: string;
}

const initialFournisseurs: Fournisseur[] = [
  { nom: 'Textile Al Andalus', contact: 'M. Karim', telephone: '+212 6 12 34 56 78', email: 'karim@alandalus.ma', produits: 'Nid d\'abeille, Mousseline', delai: '7-10 jours' },
  { nom: 'Soieries du Maghreb', contact: 'Mme Leïla', telephone: '+216 98 76 54 32', email: 'leila@soieriesmaghreb.tn', produits: 'Satin, Crêpe de soie', delai: '10-14 jours' },
  { nom: 'Coton Bio Méditerranée', contact: 'M. Youssef', telephone: '+33 6 11 22 33 44', email: 'youssef@cotonbiomed.fr', produits: 'Coton bio, Lin', delai: '5-7 jours' },
  { nom: 'Jersey Premium Istanbul', contact: 'M. Emre', telephone: '+90 555 123 45 67', email: 'emre@jerseypremium.com.tr', produits: 'Jersey, Lycra, Élasthanne', delai: '8-12 jours' },
  { nom: 'Broderies Fès', contact: 'Mme Fatima', telephone: '+212 6 98 76 54 32', email: 'fatima@broderiesfes.ma', produits: 'Broderies or, Finitions', delai: '14-21 jours' },
];

export default function FournisseursManager() {
  const [fournisseurs, setFournisseurs] = useState<Fournisseur[]>(() => {
    const saved = localStorage.getItem('sadanea-fournisseurs');
    return saved ? JSON.parse(saved) : initialFournisseurs;
  });
  const [newNom, setNewNom] = useState('');
  const [newContact, setNewContact] = useState('');
  const [newTel, setNewTel] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newProduits, setNewProduits] = useState('');
  const [newDelai, setNewDelai] = useState('');

  const save = (f: Fournisseur[]) => {
    setFournisseurs(f);
    localStorage.setItem('sadanea-fournisseurs', JSON.stringify(f));
  };

  const addFournisseur = () => {
    if (!newNom.trim()) return;
    save([...fournisseurs, { nom: newNom, contact: newContact, telephone: newTel, email: newEmail, produits: newProduits, delai: newDelai }]);
    setNewNom(''); setNewContact(''); setNewTel(''); setNewEmail(''); setNewProduits(''); setNewDelai('');
  };

  const deleteFournisseur = (i: number) => save(fournisseurs.filter((_, idx) => idx !== i));

  return (
    <div className="bg-white rounded-2xl brown-shadow p-6 mb-8">
      <h2 className="font-serif text-lg font-bold text-brown-dark mb-4"><i className="fas fa-truck text-gold mr-2"></i>Répertoire fournisseurs ({fournisseurs.length})</h2>

      {/* Tableau */}
      <div className="overflow-x-auto mb-6">
        <table className="w-full text-sm"><thead><tr className="text-left text-brown/50 border-b"><th className="pb-2 pr-3 font-medium">Fournisseur</th><th className="pb-2 pr-3 font-medium">Contact</th><th className="pb-2 pr-3 font-medium">Téléphone</th><th className="pb-2 pr-3 font-medium">Email</th><th className="pb-2 pr-3 font-medium">Produits</th><th className="pb-2 pr-3 font-medium">Délai</th><th className="pb-2 font-medium"></th></tr></thead>
          <tbody>
            {fournisseurs.map((f, i) => (
              <tr key={i} className="border-b border-brown-light/5 hover:bg-beige/50">
                <td className="py-2 pr-3 text-brown-dark font-medium text-xs">{f.nom}</td>
                <td className="py-2 pr-3 text-brown/70 text-xs">{f.contact}</td>
                <td className="py-2 pr-3 text-brown/70 text-xs">{f.telephone}</td>
                <td className="py-2 pr-3 text-brown/70 text-xs">{f.email}</td>
                <td className="py-2 pr-3 text-brown/70 text-xs">{f.produits}</td>
                <td className="py-2 pr-3 text-brown/70 text-xs">{f.delai}</td>
                <td className="py-2"><button onClick={() => deleteFournisseur(i)} className="text-red-400 hover:text-red-500 text-xs"><i className="fas fa-trash-alt"></i></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Ajouter */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 items-end">
        <div><label className="block text-xs text-brown/60 mb-1">Nom</label><input type="text" value={newNom} onChange={e => setNewNom(e.target.value)} placeholder="Fournisseur" className="w-full bg-beige border border-brown-light/20 rounded-xl px-2 py-1.5 text-xs focus:outline-none focus:border-gold" /></div>
        <div><label className="block text-xs text-brown/60 mb-1">Contact</label><input type="text" value={newContact} onChange={e => setNewContact(e.target.value)} placeholder="Nom" className="w-full bg-beige border border-brown-light/20 rounded-xl px-2 py-1.5 text-xs focus:outline-none focus:border-gold" /></div>
        <div><label className="block text-xs text-brown/60 mb-1">Téléphone</label><input type="text" value={newTel} onChange={e => setNewTel(e.target.value)} placeholder="06..." className="w-full bg-beige border border-brown-light/20 rounded-xl px-2 py-1.5 text-xs focus:outline-none focus:border-gold" /></div>
        <div><label className="block text-xs text-brown/60 mb-1">Email</label><input type="text" value={newEmail} onChange={e => setNewEmail(e.target.value)} placeholder="@" className="w-full bg-beige border border-brown-light/20 rounded-xl px-2 py-1.5 text-xs focus:outline-none focus:border-gold" /></div>
        <div><label className="block text-xs text-brown/60 mb-1">Produits</label><input type="text" value={newProduits} onChange={e => setNewProduits(e.target.value)} placeholder="Tissus" className="w-full bg-beige border border-brown-light/20 rounded-xl px-2 py-1.5 text-xs focus:outline-none focus:border-gold" /></div>
        <div><label className="block text-xs text-brown/60 mb-1">Délai</label><input type="text" value={newDelai} onChange={e => setNewDelai(e.target.value)} placeholder="Jours" className="w-full bg-beige border border-brown-light/20 rounded-xl px-2 py-1.5 text-xs focus:outline-none focus:border-gold" /></div>
      </div>
      <button onClick={addFournisseur} className="mt-3 bg-brown-dark text-beige-light px-4 py-2 rounded-xl text-xs font-medium hover:bg-brown transition-colors"><i className="fas fa-plus mr-1"></i>Ajouter</button>
    </div>
  );
}
