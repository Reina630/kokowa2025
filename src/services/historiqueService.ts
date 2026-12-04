import api from './api';

// Types
export interface HistoriquePronostic {
  id: number;
  numero_telephone: string;
  affrontement: number;
  choix: string;
  resultat?: string;
  date_vote: string;
}

export interface HistoriqueSoutien {
  id?: number;
  numero_telephone?: string;
  lutteur: string;
  raison: string;
  cree_le: string;
}

// Données fictives utilisées en secours quand le backend est inaccessible
const MOCK_PRONOSTICS: HistoriquePronostic[] = [
  { id: 1, numero_telephone: "+22790112233", affrontement: 3, choix: "l1", resultat: "gagne", date_vote: "2026-11-05" },
  { id: 2, numero_telephone: "+22796445566", affrontement: 4, choix: "l1", resultat: "gagne", date_vote: "2026-11-05" },
  { id: 3, numero_telephone: "+22791223344", affrontement: 5, choix: "l2", resultat: "perdu", date_vote: "2026-11-06" },
  { id: 4, numero_telephone: "+22799887766", affrontement: 1, choix: "l1", date_vote: "2026-11-15" },
];

const MOCK_SOUTIENS: HistoriqueSoutien[] = [
  { id: 1, numero_telephone: "+22790112233", lutteur: "1", raison: "Performance", cree_le: "2026-11-01" },
  { id: 2, numero_telephone: "+22796445566", lutteur: "9", raison: "Charisme", cree_le: "2026-11-02" },
  { id: 3, numero_telephone: "+22791223344", lutteur: "2", raison: "Fairplay", cree_le: "2026-11-03" },
];

// Service de l'historique
const historiqueService = {
  // Récupérer l'historique des pronostics
  // TODO: retirer le fallback mock une fois le backend de nouveau accessible
  getPronostics: async (): Promise<HistoriquePronostic[]> => {
    try {
      const response = await api.get('/pronostic_liste');
      return response.data;
    } catch (error) {
      console.warn('Backend inaccessible, utilisation des données fictives de pronostics:', error);
      return MOCK_PRONOSTICS;
    }
  },

  // Récupérer l'historique des soutiens
  getSoutiens: async (): Promise<HistoriqueSoutien[]> => {
    try {
      const response = await api.get('/soutien_liste');
      return response.data;
    } catch (error) {
      console.warn('Backend inaccessible, utilisation des données fictives de soutiens:', error);
      return MOCK_SOUTIENS;
    }
  },
};

export default historiqueService;
