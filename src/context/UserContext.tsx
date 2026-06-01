import { createContext, useContext, useState, type ReactNode } from 'react';
import { sendWelcomeEmail } from '../services/emailService';
import { addClient, sealClient } from '../services/clientDatabase';

export interface UserData {
  nom: string;
  prenom: string;
  email: string;
  password: string;
  adresse: string;
  complement: string;
  codePostal: string;
  ville: string;
  pays: string;
  commandes: { id: string; date: string; total: number; statut: string; produits: { nom: string; prix: number; quantite: number }[] }[];
  avoirs: number;
  bonsReduction: { code: string; valeur: number; type: 'pourcentage' | 'fixe'; actif: boolean }[];
}

interface UserContextType {
  currentUser: UserData | null;
  users: UserData[];
  registerUser: (user: UserData) => Promise<{ success: boolean; message: string }>;
  loginUser: (email: string, password: string) => { success: boolean; message: string };
  updateUser: (email: string, data: Partial<UserData>) => void;
  addAvoir: (email: string, montant: number) => void;
  logout: () => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<UserData[]>(() => {
    try {
      const saved = localStorage.getItem('sadanea-users');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [currentUser, setCurrentUser] = useState<UserData | null>(() => {
    try {
      const saved = localStorage.getItem('sadanea-current-user');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });

  const saveUsers = (newUsers: UserData[]) => {
    setUsers(newUsers);
    localStorage.setItem('sadanea-users', JSON.stringify(newUsers));
  };

  const registerUser = async (user: UserData) => {
    const exists = users.find(u => u.email === user.email);
    if (exists) {
      return { success: false, message: 'Un compte existe deja avec cette adresse email.' };
    }

    // Generer un code de reduction unique
    const codeUnique = 'BIENVENUE' + Math.random().toString(36).substring(2, 6).toUpperCase();

    const newUser: UserData = {
      ...user,
      adresse: '',
      complement: '',
      codePostal: '',
      ville: '',
      pays: 'France',
      commandes: [],
      avoirs: 0,
      bonsReduction: [{
        code: codeUnique,
        valeur: 10,
        type: 'pourcentage',
        actif: true,
      }],
    };
    saveUsers([...users, newUser]);
    setCurrentUser(newUser);
    localStorage.setItem('sadanea-current-user', JSON.stringify(newUser));

    // Envoi de l'email de bienvenue avec le code unique
    sendWelcomeEmail(user.email, user.prenom, codeUnique);

    // Ajouter a la base de donnees clients
    addClient({ email: user.email, source: 'compte', date: new Date().toISOString(), nom: user.nom, prenom: user.prenom });

    // Sceller le compte : empecher toute re-inscription avec cet email
    localStorage.setItem(`sadanea-account-sealed-${user.email}`, 'true');
    sealClient(user.email);

    // Desactiver le pop-up -10% pour ce client
    localStorage.setItem('sadanea-popup-dismissed', 'true');

    return { success: true, message: 'Compte cree avec succes !' };
  };

  const loginUser = (email: string, password: string) => {
    // Recharger depuis localStorage pour avoir les donnees a jour (avoirs, etc.)
    const saved = localStorage.getItem('sadanea-users');
    const freshUsers: UserData[] = saved ? JSON.parse(saved) : users;
    const user = freshUsers.find(u => u.email === email);
    if (!user) {
      return { success: false, message: 'Aucun compte trouve avec cet email.' };
    }
    if (user.password !== password) {
      return { success: false, message: 'Mot de passe incorrect.' };
    }
    setUsers(freshUsers);
    setCurrentUser(user);
    localStorage.setItem('sadanea-current-user', JSON.stringify(user));
    return { success: true, message: 'Connexion reussie !' };
  };

  const updateUser = (email: string, data: Partial<UserData>) => {
    const newUsers = users.map(u => u.email === email ? { ...u, ...data } : u);
    saveUsers(newUsers);
    const updated = newUsers.find(u => u.email === email) || null;
    setCurrentUser(updated);
    localStorage.setItem('sadanea-current-user', JSON.stringify(updated));
  };

  const addAvoir = (email: string, montant: number) => {
    // Lire directement depuis localStorage pour etre sur d'avoir la derniere version
    const savedUsers = localStorage.getItem('sadanea-users');
    const allUsers: UserData[] = savedUsers ? JSON.parse(savedUsers) : [];
    const updatedUsers = allUsers.map(u => u.email === email ? { ...u, avoirs: (u.avoirs || 0) + montant } : u);
    
    // Sauvegarder
    localStorage.setItem('sadanea-users', JSON.stringify(updatedUsers));
    setUsers(updatedUsers);
    
    // Mettre a jour l'utilisateur courant si c'est lui
    if (currentUser?.email === email) {
      const updated = updatedUsers.find(u => u.email === email) || null;
      setCurrentUser(updated);
      localStorage.setItem('sadanea-current-user', JSON.stringify(updated));
    }
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('sadanea-current-user');
  };

  return (
    <UserContext.Provider value={{ currentUser, users, registerUser, loginUser, updateUser, addAvoir, logout }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (!context) throw new Error('useUser must be used within UserProvider');
  return context;
}
