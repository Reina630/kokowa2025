import api from './api';

// Types
export interface Affrontement {
  id: number;
  l1: string;
  l2: string;
  etape: string;
  date: string;
  status: string;
  vainqueur: string | null;
  cree_le: string;
  nb_votes_l1: number;
  nb_votes_l2: number;
  // Scores de combat renvoyés par l'API lorsqu'ils sont renseignés.
  score_l1?: number | string | null;
  score_l2?: number | string | null;
  score1?: number | string | null;
  score2?: number | string | null;
}

export interface PronosticData {
  numero_telephone: string;
  affrontement: number;
  choix: 'l1' | 'l2';
}

// Données fictives utilisées en secours quand le backend est inaccessible
// (les id l1/l2 correspondent aux lutteurs fictifs de lutteursService.ts)
const MOCK_AFFRONTEMENTS: Affrontement[] = [
  { id: 1, l1: "1", l2: "9", etape: "Demi-finale", date: "2026-12-04", status: "en_cours", vainqueur: null, cree_le: "2026-01-10", nb_votes_l1: 1820, nb_votes_l2: 1640 },
  { id: 2, l1: "2", l2: "11", etape: "Demi-finale", date: "2026-12-06", status: "a_venir", vainqueur: null, cree_le: "2026-01-10", nb_votes_l1: 940, nb_votes_l2: 1010 },
  { id: 3, l1: "3", l2: "4", etape: "Quart de finale", date: "2026-11-05", status: "termine", vainqueur: "3", cree_le: "2026-01-10", nb_votes_l1: 2210, nb_votes_l2: 1485 },
  { id: 4, l1: "7", l2: "10", etape: "Quart de finale", date: "2026-11-05", status: "termine", vainqueur: "7", cree_le: "2026-01-10", nb_votes_l1: 1750, nb_votes_l2: 1320 },
  { id: 5, l1: "13", l2: "14", etape: "Quart de finale", date: "2026-11-06", status: "termine", vainqueur: "13", cree_le: "2026-01-10", nb_votes_l1: 1600, nb_votes_l2: 1455 },
  { id: 6, l1: "16", l2: "17", etape: "Quart de finale", date: "2026-11-06", status: "termine", vainqueur: "16", cree_le: "2026-01-10", nb_votes_l1: 980, nb_votes_l2: 875 },
];

// Service des affrontements
const affrontementsService = {
  // Récupérer la liste des affrontements
  // TODO: retirer le fallback mock une fois le backend de nouveau accessible
  getAffrontements: async (): Promise<Affrontement[]> => {
    try {
      const response = await api.get('/affrontement_liste');
      return response.data;
    } catch (error) {
      console.warn('Backend inaccessible, utilisation des données fictives d\'affrontements:', error);
      return MOCK_AFFRONTEMENTS;
    }
  },

  // Ajouter un pronostic
  // TODO: retirer le fallback mock une fois le backend de nouveau accessible
  ajouterPronostic: async (data: PronosticData) => {
    try {
      const response = await api.post('/pronostic_add', data);
      return response.data;
    } catch (error) {
      console.warn('Backend inaccessible, pronostic simulé:', error);
      return { success: true };
    }
  },
};

export default affrontementsService;
