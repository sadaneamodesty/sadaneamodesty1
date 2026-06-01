import { useState } from 'react';

export default function StockManager() {
  const [stock, setStock] = useState<{ produit: string; quantite: number; seuil: number }[]>(() => {
    const saved = localStorage.getItem('sadanea-stock');
    return saved ? JSON.parse(saved) : [
      { produit: 'Abaya Nid d\'Abeille — Édition Dune', quantite: 52, seuil: 40 },
      { produit: 'Abaya Mousseline — Bijoux du Sultan', quantite: 38, seuil: 40 },
      { produit: 'Abaya Crêpe — L\'Andalouse', quantite: 45, seuil: 40 },
      { produit: 'Abaya Jersey — Fontaine Bleue', quantite: 60, seuil: 40 },
      { produit: 'Abaya Lin — Oasis de Paix', quantite: 41, seuil: 40 },
      { produit: 'Burkini Floral — Jardin d\'Orient', quantite: 55, seuil: 40 },
      { produit: 'Burkini Turquoise — Lagoon', quantite: 32, seuil: 40 },
      { produit: 'Burkini Corail — Medina', quantite: 48, seuil: 40 },
      { produit: 'Burkini Noir — Perle Noire', quantite: 63, seuil: 40 },
      { produit: 'Burkini Blanc — Nacré', quantite: 39, seuil: 40 },
      { produit: 'Kimono Dune Doré', quantite: 44, seuil: 40 },
      { produit: 'Kimono Sultane', quantite: 35, seuil: 40 },
      { produit: 'Kimono Nuit Étoilée', quantite: 50, seuil: 40 },
      { produit: 'Kimono Vague', quantite: 58, seuil: 40 },
      { produit: 'Kimono Olive', quantite: 42, seuil: 40 },
      { produit: 'Kimono Rose des Sables', quantite: 25, seuil: 40 },
    ];
  });
  const [editIdx, setEditIdx] = useState<number | null>(null);
  const [editQty, setEditQty] = useState(0);
  const [newProduit, setNewProduit] = useState('');
  const [newQty, setNewQty] = useState(50);
  const [newSeuil, setNewSeuil] = useState(40);

  const alertes = stock.filter(s => s.quantite <= s.seuil);

  const saveStock = (newStock: typeof stock) => {
    setStock(newStock);
    localStorage.setItem('sadanea-stock', JSON.stringify(newStock));
  };

  const updateQty = (idx: number, delta: number) => {
    const newStock = [...stock];
    newStock[idx].quantite = Math.max(0, newStock[idx].quantite + delta);
    saveStock(newStock);
  };

  const startEdit = (idx: number) => { setEditIdx(idx); setEditQty(stock[idx].quantite); };
  const saveEdit = () => {
    if (editIdx === null) return;
    const newStock = [...stock];
    newStock[editIdx].quantite = Math.max(0, editQty);
    saveStock(newStock);
    setEditIdx(null);
  };
  const addProduit = () => {
    if (!newProduit.trim()) return;
    saveStock([...stock, { produit: newProduit.trim(), quantite: newQty, seuil: newSeuil }]);
    setNewProduit('');
  };
  const deleteProduit = (idx: number) => { saveStock(stock.filter((_, i) => i !== idx)); };

  return (
    <div className="bg-white rounded-2xl brown-shadow p-6 mb-8">
      <h2 className="font-serif text-lg font-bold text-brown-dark mb-4"><i className="fas fa-warehouse text-gold mr-2"></i>Gestion du stock ({stock.length} produits)</h2>
      {alertes.length > 0 && (
        <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-2xl">
          <h3 className="font-bold text-red-600 mb-2 flex items-center gap-2">🚨 Alerte stock bas ! ({alertes.length} produit(s))</h3>
          <div className="space-y-2">{alertes.map(a => (<div key={a.produit} className="flex items-center justify-between text-sm"><span className="text-red-700">{a.produit}</span><span className="font-bold text-red-600">⚠️ {a.quantite} restant(s)</span></div>))}</div>
        </div>
      )}
      <div className="overflow-x-auto mb-6">
        <table className="w-full text-sm">
          <thead><tr className="text-left text-brown/50 border-b"><th className="pb-2 pr-3 font-medium">Produit</th><th className="pb-2 pr-3 font-medium text-center">Quantité</th><th className="pb-2 pr-3 font-medium text-center">Seuil</th><th className="pb-2 font-medium text-center">Action</th></tr></thead>
          <tbody>
            {stock.map((s, i) => (
              <tr key={i} className={`border-b border-brown-light/5 ${s.quantite <= s.seuil ? 'bg-red-50/50' : ''}`}>
                <td className="py-2 pr-3 text-brown-dark text-xs">{s.produit}{s.quantite <= s.seuil && <span className="ml-2">🚨</span>}</td>
                <td className="py-2 pr-3 text-center">{editIdx === i ? <input type="number" value={editQty} onChange={e => setEditQty(Number(e.target.value))} onBlur={saveEdit} onKeyDown={e => e.key === 'Enter' && saveEdit()} className="w-16 text-center bg-beige border border-brown-light/20 rounded-lg px-2 py-1 text-xs focus:outline-none focus:border-gold" autoFocus /> : <span className={`font-bold ${s.quantite <= s.seuil ? 'text-red-600' : 'text-brown-dark'}`}>{s.quantite}</span>}</td>
                <td className="py-2 pr-3 text-center text-brown/40">{s.seuil}</td>
                <td className="py-2 text-center"><div className="flex items-center justify-center gap-1"><button onClick={() => updateQty(i, -1)} className="w-6 h-6 bg-red-50 text-red-400 rounded-full flex items-center justify-center text-xs hover:bg-red-100">−</button><button onClick={() => startEdit(i)} className="w-6 h-6 bg-beige text-brown/40 rounded-full flex items-center justify-center text-[10px] hover:bg-brown-light/20">✎</button><button onClick={() => updateQty(i, 1)} className="w-6 h-6 bg-green-50 text-green-500 rounded-full flex items-center justify-center text-xs hover:bg-green-100">+</button><button onClick={() => deleteProduit(i)} className="w-6 h-6 text-red-300 hover:text-red-500 text-xs"><i className="fas fa-trash-alt"></i></button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex gap-2 items-end"><div className="flex-1"><label className="block text-xs text-brown/60 mb-1">Nouveau produit</label><input type="text" value={newProduit} onChange={e => setNewProduit(e.target.value)} placeholder="Nom du produit" className="w-full bg-beige border border-brown-light/20 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-gold" /></div><div className="w-20"><label className="block text-xs text-brown/60 mb-1">Qté</label><input type="number" value={newQty} onChange={e => setNewQty(Number(e.target.value))} className="w-full bg-beige border border-brown-light/20 rounded-xl px-2 py-2 text-sm focus:outline-none focus:border-gold" /></div><div className="w-20"><label className="block text-xs text-brown/60 mb-1">Seuil</label><input type="number" value={newSeuil} onChange={e => setNewSeuil(Number(e.target.value))} className="w-full bg-beige border border-brown-light/20 rounded-xl px-2 py-2 text-sm focus:outline-none focus:border-gold" /></div><button onClick={addProduit} className="bg-brown-dark text-beige-light px-4 py-2 rounded-xl text-sm font-medium hover:bg-brown transition-colors">Ajouter</button></div>
    </div>
  );
}
