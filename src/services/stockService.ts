// Service de gestion du stock

interface StockItem {
  produit: string;
  quantite: number;
  seuil: number;
}

export function getStock(): StockItem[] {
  try {
    const data = localStorage.getItem('sadanea-stock');
    return data ? JSON.parse(data) : [];
  } catch { return []; }
}

export function decreaseStock(produitNom: string, quantiteVendue: number = 1): void {
  const stock = getStock();
  const item = stock.find(s => produitNom.toLowerCase().includes(s.produit.toLowerCase()) || s.produit.toLowerCase().includes(produitNom.toLowerCase()));
  if (item) {
    item.quantite = Math.max(0, item.quantite - quantiteVendue);
    localStorage.setItem('sadanea-stock', JSON.stringify(stock));
  }
}
