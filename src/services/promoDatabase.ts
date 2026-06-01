// ============================================================
// GESTION DES CODES PROMO GLOBAUX
// ============================================================

interface PromoCode {
  code: string;
  valeur: number;
  type: 'pourcentage' | 'fixe';
  actif: boolean;
  dateExpiration?: string;
  description: string;
}

export function getActivePromos(): PromoCode[] {
  try {
    const data = localStorage.getItem('sadanea-promos-globales');
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function addPromo(promo: PromoCode): void {
  const promos = getActivePromos();
  promos.push(promo);
  localStorage.setItem('sadanea-promos-globales', JSON.stringify(promos));
}

export function removePromo(code: string): void {
  const promos = getActivePromos().filter(p => p.code !== code);
  localStorage.setItem('sadanea-promos-globales', JSON.stringify(promos));
}

export function validatePromo(code: string): PromoCode | null {
  const promos = getActivePromos();
  const promo = promos.find(p => p.code.toUpperCase() === code.toUpperCase() && p.actif);
  if (!promo) return null;

  // Verifier l'expiration
  if (promo.dateExpiration) {
    if (new Date(promo.dateExpiration) < new Date()) {
      return null;
    }
  }
  return promo;
}
