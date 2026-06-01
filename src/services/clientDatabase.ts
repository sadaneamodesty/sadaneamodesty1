// ============================================================
// BASE DE DONNEES CLIENTS (localStorage)
// ============================================================
// Double stockage pour securite :
// - sadanea-clients-db : base principale
// - sadanea-clients-backup : sauvegarde automatique

interface ClientEntry {
  email: string;
  source: 'newsletter' | 'popup' | 'compte';
  date: string;
  nom?: string;
  prenom?: string;
  scelle?: boolean;
}

function backup(): void {
  const data = localStorage.getItem('sadanea-clients-db');
  if (data) {
    localStorage.setItem('sadanea-clients-backup', data);
  }
}

function restoreFromBackup(): ClientEntry[] {
  const backup = localStorage.getItem('sadanea-clients-backup');
  if (backup) {
    localStorage.setItem('sadanea-clients-db', backup);
    return JSON.parse(backup);
  }
  return [];
}

export function getAllClients(): ClientEntry[] {
  try {
    const data = localStorage.getItem('sadanea-clients-db');
    if (!data) return restoreFromBackup();
    const clients: ClientEntry[] = JSON.parse(data);
    if (!Array.isArray(clients)) return restoreFromBackup();
    return clients;
  } catch {
    return restoreFromBackup();
  }
}

export function addClient(entry: ClientEntry): void {
  const clients = getAllClients();
  // Backup avant modification
  backup();

  // Eviter les doublons : mettre a jour si l'email existe
  const existing = clients.findIndex(c => c.email === entry.email);
  if (existing >= 0) {
    // Preserver les infos existantes, ne pas ecraser nom/prenom si vide
    clients[existing] = {
      ...clients[existing],
      ...entry,
      nom: entry.nom || clients[existing].nom,
      prenom: entry.prenom || clients[existing].prenom,
    };
  } else {
    clients.push({ ...entry, scelle: entry.source === 'compte' });
  }
  localStorage.setItem('sadanea-clients-db', JSON.stringify(clients));
}

export function removeClient(email: string): void {
  const clients = getAllClients();
  backup();
  const filtered = clients.filter(c => c.email !== email);
  localStorage.setItem('sadanea-clients-db', JSON.stringify(filtered));
}

export function sealClient(email: string): void {
  const clients = getAllClients();
  const idx = clients.findIndex(c => c.email === email);
  if (idx >= 0) {
    clients[idx].scelle = true;
    localStorage.setItem('sadanea-clients-db', JSON.stringify(clients));
    localStorage.setItem(`sadanea-account-sealed-${email}`, 'true');
  }
}

export function getClientCount(): number {
  return getAllClients().length;
}
