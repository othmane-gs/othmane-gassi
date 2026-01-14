// ===== CONFIGURATION =====
const API_BASE_URL = 'https://dummyjson.com';
const DATA_PATH = '../data/';

// ===== FONCTIONS DE MAPPING =====
function mapperProduit(produitAPI) {
  return {
    id: produitAPI.id,
    nom: produitAPI.title,
    SKU: 'SKU-' + produitAPI.id,
    price: produitAPI.price,
    categorieId: produitAPI.category,
    description: produitAPI.description,
    seuil_alerte: 10,
    date_creation: new Date().toISOString(),
    image_url: produitAPI.thumbnail,
    statut: true
  };
}

function mapperFournisseur(userAPI) {
  return {
    id: userAPI.id,
    nom: userAPI.firstName + ' ' + userAPI.lastName + ' Supplies',
    telephone: userAPI.phone,
    email: userAPI.email,
    adresse: userAPI.address.address,
    ville: userAPI.address.city,
    pays: userAPI.address.country || 'Non spécifié',
    date_creation: new Date().toISOString(),
    statut: true
  };
}

// ===== FONCTIONS API EXTERNES =====
function fetchProduitsAPI() {
  return fetch(`${API_BASE_URL}/products`)
    .then(response => response.json())
    .then(data => data.products.map(mapperProduit))
    .catch(error => {
      console.error('Erreur fetch produits:', error);
      return [];
    });
}

function fetchCategoriesAPI() {
  return fetch(`${API_BASE_URL}/products/categories`)
    .then(response => response.json())
    .then(data => {
      // Vérifier si les données sont des objets ou des strings
      return data.map((cat, index) => {
        if (typeof cat === 'string') {
          return {
            id: index + 1,
            nom: cat,
            slug: cat,
            date_creation: new Date().toISOString()
          };
        } else {
          return {
            id: index + 1,
            nom: cat.name || cat.slug,
            slug: cat.slug,
            date_creation: new Date().toISOString()
          };
        }
      });
    })
    .catch(error => {
      console.error('Erreur fetch catégories:', error);
      return [];
    });
}

function fetchFournisseursAPI() {
  return fetch(`${API_BASE_URL}/users`)
    .then(response => response.json())
    .then(data => data.users.map(mapperFournisseur))
    .catch(error => {
      console.error('Erreur fetch fournisseurs:', error);
      return [];
    });
}

// ===== FONCTIONS JSON LOCAUX =====
function fetchEntrepotsLocal() {
  return fetch(`${DATA_PATH}entrepots.json`)
    .then(response => response.json())
    .catch(error => {
      console.error('Erreur fetch entrepôts:', error);
      return [];
    });
}

function fetchCommandesLocal() {
  return fetch(`${DATA_PATH}commandes.json`)
    .then(response => response.json())
    .catch(error => {
      console.error('Erreur fetch commandes:', error);
      return [];
    });
}

function fetchProduitEntrepotLocal() {
  return fetch(`${DATA_PATH}produit_entrepot.json`)
    .then(response => response.json())
    .catch(error => {
      console.error('Erreur fetch produit_entrepot:', error);
      return [];
    });
}

function fetchProduitFournisseurLocal() {
  return fetch(`${DATA_PATH}produit_fournisseur.json`)
    .then(response => response.json())
    .catch(error => {
      console.error('Erreur fetch produit_fournisseur:', error);
      return [];
    });
}

function fetchLignesCommandeLocal() {
  return fetch(`${DATA_PATH}ligne_commande.json`)
    .then(response => response.json())
    .catch(error => {
      console.error('Erreur fetch lignes commande:', error);
      return [];
    });
}