import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { validatePromo } from '../services/promoDatabase';
import { useUser } from '../context/UserContext';

export default function CartDrawer() {
  const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal } = useCart();
  const { currentUser } = useUser();
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; valeur: number; type: string } | null>(null);
  const [promoError, setPromoError] = useState('');
  const [paid, setPaid] = useState(false);
  const [isUserPromo, setIsUserPromo] = useState(false);
  const [useAvoir, setUseAvoir] = useState(false);

  const userBons = currentUser?.bonsReduction || [];
  const userAvoir = currentUser?.avoirs || 0;

  const applyPromo = () => {
    if (!promoInput.trim()) return;
    setPromoError('');
    const globalPromo = validatePromo(promoInput.trim());
    if (globalPromo) { setAppliedPromo({ code: globalPromo.code, valeur: globalPromo.valeur, type: globalPromo.type }); setIsUserPromo(false); setPromoInput(''); return; }
    const userPromo = userBons.find(b => b.code.toUpperCase() === promoInput.trim().toUpperCase() && b.actif);
    if (userPromo) { setAppliedPromo({ code: userPromo.code, valeur: userPromo.valeur, type: userPromo.type }); setIsUserPromo(true); setPromoInput(''); return; }
    setPromoError('Code promo invalide ou expire');
  };

  const handleStripePayment = async () => {
    if (cart.length === 0) return;
    if (isUserPromo && appliedPromo && currentUser) {
      const updatedBons = currentUser.bonsReduction.map(b => b.code === appliedPromo.code ? { ...b, actif: false } : b);
      const usersStr = localStorage.getItem('sadanea-users');
      if (usersStr) { const users = JSON.parse(usersStr); localStorage.setItem('sadanea-users', JSON.stringify(users.map((u: { email: string }) => u.email === currentUser.email ? { ...u, bonsReduction: updatedBons } : u))); }
      localStorage.setItem('sadanea-current-user', JSON.stringify({ ...currentUser, bonsReduction: updatedBons }));
    }
    localStorage.setItem('sadanea-pending-order', JSON.stringify({ items: cart, total: finalTotal, userEmail: currentUser?.email, avoirUsed: useAvoir ? avoirApplied : 0 }));
    try {
      const res = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ items: cart.map(item => ({ name: item.name, price: item.price, quantity: item.quantity })), successUrl: window.location.origin + '?stripe=success', cancelUrl: window.location.origin + '?stripe=cancel' }) });
      const data = await res.json();
      if (data.url) window.location.href = data.url;
    } catch (err) { console.error('Erreur Stripe:', err); }
  };

  const calculateReduction = (): number => { if (!appliedPromo) return 0; if (appliedPromo.type === 'pourcentage') return cartTotal * (appliedPromo.valeur / 100); return Math.min(appliedPromo.valeur, cartTotal); };
  const reduction = calculateReduction();
  const avoirApplied = useAvoir ? Math.min(userAvoir, cartTotal - reduction) : 0;
  const finalTotal = Math.max(0, cartTotal - reduction - avoirApplied);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[200]">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
      <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-beige-light shadow-2xl animate-fade-in-up">
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-brown-light/20">
            <h2 className="font-serif text-xl font-bold text-brown-dark"><i className="fas fa-shopping-bag text-gold mr-2"></i>Mon Panier ({cart.length})</h2>
            <button onClick={() => setIsCartOpen(false)} className="w-8 h-8 bg-beige rounded-full flex items-center justify-center text-brown hover:bg-brown-light/20"><i className="fas fa-times"></i></button>
          </div>
          <div className="flex-1 overflow-y-auto p-6">
            {cart.length === 0 ? (
              <div className="text-center py-12"><div className="w-20 h-20 bg-beige rounded-full flex items-center justify-center mx-auto mb-4 text-brown/30 text-3xl"><i className="fas fa-shopping-bag"></i></div><p className="text-brown/50">Votre panier est vide</p><button onClick={() => setIsCartOpen(false)} className="mt-4 text-brown hover:text-brown-dark underline text-sm">Continuer mes achats</button></div>
            ) : (
              <div className="space-y-4">
                {cart.map(item => (
                  <div key={item.id} className="flex gap-4 bg-white rounded-xl p-3 brown-shadow-sm">
                    <div className="w-20 h-24 rounded-lg overflow-hidden bg-beige flex-shrink-0 flex items-center justify-center text-brown/20 text-2xl"><i className="fas fa-tshirt"></i></div>
                    <div className="flex-1 min-w-0"><h4 className="font-medium text-brown-dark text-sm truncate">{item.name}</h4><div className="text-gold font-bold text-sm mt-1">{item.price.toFixed(2)}</div><div className="flex items-center gap-3 mt-2"><button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-7 h-7 bg-beige rounded-full flex items-center justify-center text-brown-dark hover:bg-brown-light/20 text-xs"><i className="fas fa-minus"></i></button><span className="text-sm font-medium w-5 text-center">{item.quantity}</span><button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 bg-beige rounded-full flex items-center justify-center text-brown-dark hover:bg-brown-light/20 text-xs"><i className="fas fa-plus"></i></button><button onClick={() => removeFromCart(item.id)} className="ml-auto text-red-400 hover:text-red-500 text-sm"><i className="fas fa-trash-alt"></i></button></div></div>
                  </div>
                ))}
              </div>
            )}
          </div>
          {cart.length > 0 && (
            <div className="p-6 border-t border-brown-light/20 bg-white">
              <div className="flex gap-2 mb-3"><input type="text" value={promoInput} onChange={e => { setPromoInput(e.target.value); setPromoError(''); }} placeholder="Code promo" className="flex-1 border border-brown-light/20 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-gold" disabled={!!appliedPromo} />{!appliedPromo ? <button onClick={applyPromo} className="bg-beige text-brown-dark px-4 py-2 rounded-full text-sm font-medium hover:bg-brown-light/20">Appliquer</button> : <button onClick={() => { setAppliedPromo(null); setPromoError(''); }} className="bg-red-50 text-red-400 px-4 py-2 rounded-full text-sm font-medium hover:bg-red-100"><i className="fas fa-times mr-1"></i>Retirer</button>}</div>
              {promoError && <p className="text-red-400 text-xs mb-3">{promoError}</p>}
              {appliedPromo && <div className="bg-green-50 text-green-700 text-xs px-3 py-2 rounded-lg mb-3 flex items-center gap-2"><i className="fas fa-check-circle"></i>Code <strong>{appliedPromo.code}</strong> applique (-{appliedPromo.valeur}{appliedPromo.type === 'pourcentage' ? '%' : '€'})</div>}
              {currentUser && userAvoir > 0 && (
                <div className="mb-3 p-3 bg-gold/5 border border-gold/20 rounded-xl"><label className="flex items-center gap-3 cursor-pointer"><input type="checkbox" checked={useAvoir} onChange={e => setUseAvoir(e.target.checked)} className="accent-gold w-4 h-4" /><span className="flex-1 text-sm text-brown-dark">Utiliser mon avoir de <strong className="text-gold">{userAvoir.toFixed(2)}€</strong></span></label></div>
              )}
              <div className="flex justify-between mb-1 text-sm"><span className="text-brown/60">Sous-total</span><span className="font-medium text-brown-dark">{cartTotal.toFixed(2)}€</span></div>
              {appliedPromo && <div className="flex justify-between mb-1 text-sm"><span className="text-green-600">Reduction</span><span className="font-medium text-green-600">-{reduction.toFixed(2)}€</span></div>}
              {useAvoir && avoirApplied > 0 && <div className="flex justify-between mb-1 text-sm"><span className="text-gold">Avoir utilise</span><span className="font-medium text-gold">-{avoirApplied.toFixed(2)}€</span></div>}
              <div className="flex justify-between mb-2 text-sm"><span className="text-brown/60">Livraison</span><span className="text-brown/40">{finalTotal >= 100 ? 'Offerte' : 'Calculee apres'}</span></div>
              <div className="flex justify-between mb-4 font-bold text-brown-dark"><span>Total</span><span className="text-lg">{finalTotal.toFixed(2)}€</span></div>
              {paid ? <div className="bg-green-500 text-white py-4 rounded-full font-medium text-center animate-fade-in-up"><i className="fas fa-check-circle mr-2"></i>Paiement effectue - Merci !</div> : <button onClick={handleStripePayment} className="w-full bg-brown-dark text-beige-light py-3 rounded-full font-medium hover:bg-brown transition-colors flex items-center justify-center gap-2"><i className="fab fa-stripe"></i> Payer avec Stripe - {finalTotal.toFixed(2)}€</button>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
