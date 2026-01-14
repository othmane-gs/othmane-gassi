// ===== GESTIONNAIRE DE STOCKAGE LOCAL =====

const STORAGE_KEYS = {
  PRODUITS: 'mymanager_produits',
  CATEGORIES: 'mymanager_categories',
  FOURNISSEURS: 'mymanager_fournisseurs',
  ENTREPOTS: 'mymanager_entrepots',
  COMMANDES: 'mymanager_commandes',
  LIGNE_COMMANDE: 'mymanager_ligne_commande',
  PRODUIT_ENTREPOT: 'mymanager_produit_entrepot',
  PRODUIT_FOURNISSEUR: 'mymanager_produit_fournisseur',
  USERS: 'mymanager_users'
};

// ===== FONCTIONS DE SAUVEGARDE =====

function sauvegarderProduits(produits) {
  localStorage.setItem(STORAGE_KEYS.PRODUITS, JSON.stringify(produits));
}

function sauvegarderCategories(categories) {
  localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
}

function sauvegarderFournisseurs(fournisseurs) {
  localStorage.setItem(STORAGE_KEYS.FOURNISSEURS, JSON.stringify(fournisseurs));
}

function sauvegarderEntrepots(entrepots) {
  localStorage.setItem(STORAGE_KEYS.ENTREPOTS, JSON.stringify(entrepots));
}

function sauvegarderCommandes(commandes) {
  localStorage.setItem(STORAGE_KEYS.COMMANDES, JSON.stringify(commandes));
}

function sauvegarderProduitEntrepot(data) {
  localStorage.setItem(STORAGE_KEYS.PRODUIT_ENTREPOT, JSON.stringify(data));
}

function sauvegarderProduitFournisseur(data) {
  localStorage.setItem(STORAGE_KEYS.PRODUIT_FOURNISSEUR, JSON.stringify(data));
}

function sauvegarderLigneCommande(data) {
  localStorage.setItem(STORAGE_KEYS.LIGNE_COMMANDE, JSON.stringify(data));
}

// ===== FONCTIONS DE RÉCUPÉRATION =====

function getProduits() {
  const data = localStorage.getItem(STORAGE_KEYS.PRODUITS);
  return data ? JSON.parse(data) : [];
}

function getCategories() {
  const data = localStorage.getItem(STORAGE_KEYS.CATEGORIES);
  return data ? JSON.parse(data) : [];
}

function getFournisseurs() {
  const data = localStorage.getItem(STORAGE_KEYS.FOURNISSEURS);
  return data ? JSON.parse(data) : [];
}

function getEntrepots() {
  const data = localStorage.getItem(STORAGE_KEYS.ENTREPOTS);
  return data ? JSON.parse(data) : [];
}

function getCommandes() {
  const data = localStorage.getItem(STORAGE_KEYS.COMMANDES);
  return data ? JSON.parse(data) : [];
}

function getProduitEntrepot() {
  const data = localStorage.getItem(STORAGE_KEYS.PRODUIT_ENTREPOT);
  return data ? JSON.parse(data) : [];
}

function getProduitFournisseur() {
  const data = localStorage.getItem(STORAGE_KEYS.PRODUIT_FOURNISSEUR);
  return data ? JSON.parse(data) : [];
}

function getLigneCommande() {
  const data = localStorage.getItem(STORAGE_KEYS.LIGNE_COMMANDE);
  return data ? JSON.parse(data) : [];
}

// ===== FONCTION D'INITIALISATION =====

async function initialiserDonnees() {
  console.log('Initialisation des données...');
  
  // Charger depuis les APIs/JSON
  const produits = await fetchProduitsAPI();
  const categories = await fetchCategoriesAPI();
  const fournisseurs = await fetchFournisseursAPI();
  const entrepots = await fetchEntrepotsLocal();
  const commandes = await fetchCommandesLocal();
  const produitEntrepot = await fetchProduitEntrepotLocal();
  const produitFournisseur = await fetchProduitFournisseurLocal();
  const ligneCommande = await fetchLignesCommandeLocal();
  
  // Sauvegarder dans LocalStorage
  sauvegarderProduits(produits);
  sauvegarderCategories(categories);
  sauvegarderFournisseurs(fournisseurs);
  sauvegarderEntrepots(entrepots);
  sauvegarderCommandes(commandes);
  sauvegarderProduitEntrepot(produitEntrepot);
  sauvegarderProduitFournisseur(produitFournisseur);
  sauvegarderLigneCommande(ligneCommande);
  
  console.log('Données initialisées avec succès !');
  console.log('Produits:', produits.length);
  console.log('Catégories:', categories.length);
  console.log('Fournisseurs:', fournisseurs.length);
  console.log('Entrepôts:', entrepots.length);
  console.log('Commandes:', commandes.length);
  console.log('Produit-Entrepot:', produitEntrepot.length);
  console.log('Produit-Fournisseur:', produitFournisseur.length);
  console.log('Ligne-Commande:', ligneCommande.length);
}

// ===== FONCTION DE RÉINITIALISATION =====

function reinitialiserDonnees() {
  localStorage.clear();
  console.log('LocalStorage vidé !');
  initialiserDonnees();
}

// ===== GESTION DES UTILISATEURS =====

// Utilisateurs par défaut
const DEFAULT_USERS = [
    {
        id: 1,
        username: 'superadmin',
        password: 'super123',
        nom: 'Super Administrateur',
        email: 'super@mymanager.com',
        role: 'super_admin',
        statut: true,
        date_creation: new Date().toISOString()
    },
    {
        id: 2,
        username: 'admin',
        password: 'admin',
        nom: 'Administrateur',
        email: 'admin@mymanager.com',
        role: 'admin',
        statut: true,
        date_creation: new Date().toISOString()
    },
    {
        id: 3,
        username: 'manager',
        password: 'manager',
        nom: 'Manager Stock',
        email: 'manager@mymanager.com',
        role: 'manager',
        statut: true,
        date_creation: new Date().toISOString()
    },
    {
        id: 4,
        username: 'agent',
        password: 'agent',
        nom: 'Agent Consultation',
        email: 'agent@mymanager.com',
        role: 'agent',
        statut: true,
        date_creation: new Date().toISOString()
    }
];

// Sauvegarder les utilisateurs
function sauvegarderUtilisateurs(users) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

// Récupérer les utilisateurs
function getUtilisateurs() {
    const data = localStorage.getItem(STORAGE_KEYS.USERS);
    if (!data) {
        // Initialiser avec les utilisateurs par défaut
        sauvegarderUtilisateurs(DEFAULT_USERS);
        return DEFAULT_USERS;
    }
    return JSON.parse(data);
}

// Obtenir l'utilisateur connecté
function getUtilisateurConnecte() {
    const username = localStorage.getItem('username');
    if (!username) return null;
    
    const users = getUtilisateurs();
    return users.find(u => u.username === username);
}