import api from './api';

// Types
export interface Lutteur {
  id: string;
  nom: string;
  region: string;
  poids: string;
  photo: string | null;
  toise: string;
  total_soutiens: number;
  en_lisse: boolean;
  cree_le: string;
}

export interface SupportLutteurData {
  lutteur: string;
  raison: 'Fairplay' | 'Charisme' | 'Performance';
}

export interface GratifierLutteurData {
  lutteur_id: string;
  montant: number;
}

// Données fictives (lutteurs nigériens réels) utilisées en secours quand le backend est inaccessible
const MOCK_LUTTEURS: Lutteur[] = [
  { id: "1", nom: "Issaka Issaka", region: "Dosso", poids: "88 kg", photo: null, toise: "1m82", total_soutiens: 2430, en_lisse: false, cree_le: "2026-01-10" },
  { id: "2", nom: "Noura Hassane", region: "Tahoua", poids: "91 kg", photo: null, toise: "1m85", total_soutiens: 3180, en_lisse: false, cree_le: "2026-01-10" },
  { id: "3", nom: "Badamassi Alhassane", region: "Zinder", poids: "86 kg", photo: null, toise: "1m80", total_soutiens: 1875, en_lisse: true, cree_le: "2026-01-10" },
  { id: "4", nom: "Laminou Mai Dabba", region: "Agadez", poids: "83 kg", photo: null, toise: "1m78", total_soutiens: 1420, en_lisse: false, cree_le: "2026-01-10" },
  { id: "5", nom: "Zakirou Zakari", region: "Tahoua", poids: "89 kg", photo: null, toise: "1m83", total_soutiens: 990, en_lisse: false, cree_le: "2026-01-10" },
  { id: "6", nom: "Bello Illa", region: "Dosso", poids: "84 kg", photo: null, toise: "1m79", total_soutiens: 1260, en_lisse: false, cree_le: "2026-01-10" },
  { id: "7", nom: "Kadadé Zambo", region: "Zinder", poids: "90 kg", photo: null, toise: "1m84", total_soutiens: 2010, en_lisse: false, cree_le: "2026-01-10" },
  { id: "8", nom: "Laouali Abdou \"Langa Langa\"", region: "Zinder", poids: "87 kg", photo: null, toise: "1m81", total_soutiens: 1105, en_lisse: true, cree_le: "2026-01-10" },
  { id: "9", nom: "Balla Harouna", region: "Zinder", poids: "92 kg", photo: null, toise: "1m86", total_soutiens: 2670, en_lisse: false, cree_le: "2026-01-10" },
  { id: "10", nom: "Alio Salaou", region: "Agadez", poids: "85 kg", photo: null, toise: "1m80", total_soutiens: 845, en_lisse: false, cree_le: "2026-01-10" },
  { id: "11", nom: "Aibo Hassan", region: "Maradi", poids: "93 kg", photo: null, toise: "1m87", total_soutiens: 3025, en_lisse: false, cree_le: "2026-01-10" },
  { id: "12", nom: "Mati Souley", region: "Maradi", poids: "82 kg", photo: null, toise: "1m77", total_soutiens: 760, en_lisse: true, cree_le: "2026-01-10" },
  { id: "13", nom: "Sani Habou", region: "Maradi", poids: "88 kg", photo: null, toise: "1m82", total_soutiens: 1540, en_lisse: false, cree_le: "2026-01-10" },
  { id: "14", nom: "Yacouba Adamou", region: "Niamey", poids: "86 kg", photo: null, toise: "1m80", total_soutiens: 1890, en_lisse: false, cree_le: "2026-01-10" },
  { id: "15", nom: "Abba Ibrahim", region: "Niamey", poids: "84 kg", photo: null, toise: "1m78", total_soutiens: 670, en_lisse: true, cree_le: "2026-01-10" },
  { id: "16", nom: "Mansour Issa", region: "Diffa", poids: "89 kg", photo: null, toise: "1m83", total_soutiens: 1320, en_lisse: false, cree_le: "2026-01-10" },
  { id: "17", nom: "Ousmane Hassan \"Janvier\"", region: "Tillabéri", poids: "87 kg", photo: null, toise: "1m81", total_soutiens: 980, en_lisse: false, cree_le: "2026-01-10" },
  { id: "18", nom: "Balla Kado", region: "Zinder", poids: "91 kg", photo: null, toise: "1m85", total_soutiens: 2155, en_lisse: true, cree_le: "2026-01-10" },
];

// Service des lutteurs
const lutteursService = {
  // Récupérer la liste des lutteurs
  // TODO: retirer le fallback mock une fois le backend de nouveau accessible
  getLutteurs: async () => {
    try {
      const response = await api.get('/lutteur_liste');
      return response.data;
    } catch (error) {
      console.warn('Backend inaccessible, utilisation des données fictives de lutteurs:', error);
      return MOCK_LUTTEURS;
    }
  },

  // Récupérer un lutteur par ID
  // TODO: retirer le fallback mock une fois le backend de nouveau accessible
  getLutteurById: async (id: number) => {
    try {
      const response = await api.get(`/lutteur/${id}`);
      return response.data;
    } catch (error) {
      console.warn('Backend inaccessible, utilisation des données fictives de lutteur:', error);
      return MOCK_LUTTEURS.find((l) => l.id === String(id)) ?? null;
    }
  },

  // Soutenir un lutteur
  // TODO: retirer le fallback mock une fois le backend de nouveau accessible
  supporterLutteur: async (data: SupportLutteurData) => {
    try {
      const response = await api.post('/soutien_add', data);
      return response.data;
    } catch (error) {
      console.warn('Backend inaccessible, soutien simulé:', error);
      return { success: true };
    }
  },

  // Gratifier un lutteur
  // TODO: retirer le fallback mock une fois le backend de nouveau accessible
  gratifierLutteur: async (data: GratifierLutteurData) => {
    try {
      const response = await api.post('/lutteur_gratifier', data);
      return response.data;
    } catch (error) {
      console.warn('Backend inaccessible, gratification simulée:', error);
      return { success: true };
    }
  },

  // Inscription d'un nouvel utilisateur
  // TODO: retirer le fallback mock une fois le backend de nouveau accessible
  register: async (data: {
    first_name: string;
    telephone: string;
    pays: string;
    region: string;
    favoris: string;
  }) => {
    try {
      const response = await api.post('/auth/register', data);
      return response.data;
    } catch (error) {
      console.warn('Backend inaccessible, inscription simulée:', error);
      return { success: true };
    }
  },
};

export default lutteursService;
