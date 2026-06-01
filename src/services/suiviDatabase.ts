// ============================================================
// BASE DE DONNEES SUIVI DE COMMANDE
// ============================================================

interface SuiviCommande {
  numeroColis: string;
  emailClient: string;
  nomClient: string;
  dateCommande: string;
  statut: 'preparation' | 'expedie' | 'en_transit' | 'livre';
  etapes: { date: string; statut: string; lieu: string }[];
}

export function getSuivi(numeroColis: string): SuiviCommande | null {
  try {
    const data = localStorage.getItem('sadanea-suivis');
    const suivis: SuiviCommande[] = data ? JSON.parse(data) : [];
    return suivis.find(s => s.numeroColis === numeroColis) || null;
  } catch {
    return null;
  }
}

export function getAllSuivis(): SuiviCommande[] {
  try {
    const data = localStorage.getItem('sadanea-suivis');
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function addSuivi(suivi: SuiviCommande): void {
  const suivis = getAllSuivis();
  suivis.push(suivi);
  localStorage.setItem('sadanea-suivis', JSON.stringify(suivis));
}

export function updateSuivi(numeroColis: string, updates: Partial<SuiviCommande>): void {
  const suivis = getAllSuivis();
  const idx = suivis.findIndex(s => s.numeroColis === numeroColis);
  if (idx >= 0) {
    suivis[idx] = { ...suivis[idx], ...updates };
    localStorage.setItem('sadanea-suivis', JSON.stringify(suivis));
  }
}

export function removeSuivi(numeroColis: string): void {
  const suivis = getAllSuivis().filter(s => s.numeroColis !== numeroColis);
  localStorage.setItem('sadanea-suivis', JSON.stringify(suivis));
}

export function supprimerSuivisParEmail(email: string): void {
  const suivis = getAllSuivis().filter(s => s.emailClient !== email);
  localStorage.setItem('sadanea-suivis', JSON.stringify(suivis));
}

export function getSuiviByEmail(email: string): SuiviCommande[] {
  return getAllSuivis().filter(s => s.emailClient === email);
}
