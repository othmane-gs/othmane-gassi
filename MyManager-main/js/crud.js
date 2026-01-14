// ===== OPÉRATIONS CRUD POUR PRODUITS =====

// CREATE - Ajouter un produit
function ajouterProduit(produit) {
  const produits = getProduits();
  
  // Générer un nouvel ID
  const nouveauId = produits.length > 0 
    ? Math.max(...produits.map(p => p.id)) + 1 
    : 1;
  
  produit.id = nouveauId;
  produit.date_creation = new Date().toISOString();
  
  produits.push(produit);
  sauvegarderProduits(produits);
  
  console.log('Produit ajouté:', produit);
  return produit;
}

// READ - Obtenir un produit par ID
function getProduitParId(id) {
  const produits = getProduits();
  return produits.find(p => p.id == id);
}

// UPDATE - Modifier un produit
function modifierProduit(id, nouvellesDonnees) {
  const produits = getProduits();
  const index = produits.findIndex(p => p.id == id);
  
  if (index !== -1) {
    produits[index] = { ...produits[index], ...nouvellesDonnees };
    sauvegarderProduits(produits);
    console.log('Produit modifié:', produits[index]);
    return produits[index];
  }
  
  console.error('Produit non trouvé');
  return null;
}

// DELETE - Supprimer un produit
function supprimerProduit(id) {
  const produits = getProduits();
  const index = produits.findIndex(p => p.id == id);
  
  if (index !== -1) {
    const produitSupprime = produits.splice(index, 1)[0];
    sauvegarderProduits(produits);
    console.log('Produit supprimé:', produitSupprime);
    return true;
  }
  
  console.error('Produit non trouvé');
  return false;
}

// ===== OPÉRATIONS CRUD POUR CATEGORIES =====

function ajouterCategorie(categorie) {
  const categories = getCategories();
  const nouvelId = categories.length > 0 
    ? Math.max(...categories.map(c => c.id)) + 1 
    : 1;
  
  // Générer le slug à partir du nom
  const slug = categorie.nom
    .toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // Enlever les accents
    .replace(/[^a-z0-9]+/g, '-') // Remplacer caractères spéciaux par -
    .replace(/^-+|-+$/g, ''); // Enlever les - au début/fin
  
  categorie.id = nouvelId;
  categorie.slug = slug;
  categorie.date_creation = new Date().toISOString();
  
  categories.push(categorie);
  sauvegarderCategories(categories);
  
  console.log('Catégorie ajoutée:', categorie);
  return categorie;
}

function modifierCategorie(id, nouvellesDonnees) {
  const categories = getCategories();
  const index = categories.findIndex(c => c.id == id);
  
  if (index !== -1) {
    // Si le nom change, régénérer le slug
    if (nouvellesDonnees.nom) {
      nouvellesDonnees.slug = nouvellesDonnees.nom
        .toLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
    }
    
    categories[index] = { ...categories[index], ...nouvellesDonnees };
    sauvegarderCategories(categories);
    console.log('Catégorie modifiée:', categories[index]);
    return categories[index];
  }
  
  return null;
}

function supprimerCategorie(id) {
  const categories = getCategories();
  const index = categories.findIndex(c => c.id == id);
  
  if (index !== -1) {
    const categorieSupprimee = categories.splice(index, 1)[0];
    sauvegarderCategories(categories);
    console.log('Catégorie supprimée:', categorieSupprimee);
    return true;
  }
  
  return false;
}

// ===== OPÉRATIONS CRUD POUR FOURNISSEURS =====

function ajouterFournisseur(fournisseur) {
  const fournisseurs = getFournisseurs();
  const nouvelId = fournisseurs.length > 0 
    ? Math.max(...fournisseurs.map(f => f.id)) + 1 
    : 1;
  
  fournisseur.id = nouvelId;
  fournisseur.date_creation = new Date().toISOString();
  // Ne pas forcer statut = true, garder la valeur passée
  if (fournisseur.statut === undefined) {
    fournisseur.statut = true; // Valeur par défaut seulement si non défini
  }
  
  fournisseurs.push(fournisseur);
  sauvegarderFournisseurs(fournisseurs);
  
  console.log('Fournisseur ajouté:', fournisseur);
  return fournisseur;
}

function modifierFournisseur(id, nouvellesDonnees) {
  const fournisseurs = getFournisseurs();
  const index = fournisseurs.findIndex(f => f.id == id);
  
  if (index !== -1) {
    fournisseurs[index] = { ...fournisseurs[index], ...nouvellesDonnees };
    sauvegarderFournisseurs(fournisseurs);
    console.log('Fournisseur modifié:', fournisseurs[index]);
    return fournisseurs[index];
  }
  
  return null;
}

function supprimerFournisseur(id) {
  const fournisseurs = getFournisseurs();
  const index = fournisseurs.findIndex(f => f.id == id);
  
  if (index !== -1) {
    const fournisseurSupprime = fournisseurs.splice(index, 1)[0];
    sauvegarderFournisseurs(fournisseurs);
    console.log('Fournisseur supprimé:', fournisseurSupprime);
    return true;
  }
  
  return false;
}

// ===== OPÉRATIONS CRUD POUR ENTREPOTS =====

function ajouterEntrepot(entrepot) {
  const entrepots = getEntrepots();
  
  // Générer un nouvel ID (format: e4, e5, etc.)
  const dernierNumero = entrepots.length > 0 
    ? Math.max(...entrepots.map(e => parseInt(e.id.substring(1)))) 
    : 0;
  const nouvelId = 'e' + (dernierNumero + 1);
  
  entrepot.id = nouvelId;
  entrepot.date_creation = new Date().toISOString();
  // Ne pas forcer statut = true, garder la valeur passée
  if (entrepot.statut === undefined) {
    entrepot.statut = true; // Valeur par défaut seulement si non défini
  }
  
  entrepots.push(entrepot);
  sauvegarderEntrepots(entrepots);
  
  console.log('Entrepôt ajouté:', entrepot);
  return entrepot;
}

function getEntrepotParId(id) {
  const entrepots = getEntrepots();
  return entrepots.find(e => e.id === id);
}

function modifierEntrepot(id, nouvellesDonnees) {
  const entrepots = getEntrepots();
  const index = entrepots.findIndex(e => e.id === id);
  
  if (index !== -1) {
    entrepots[index] = { ...entrepots[index], ...nouvellesDonnees };
    sauvegarderEntrepots(entrepots);
    console.log('Entrepôt modifié:', entrepots[index]);
    return entrepots[index];
  }
  
  console.error('Entrepôt non trouvé');
  return null;
}

function supprimerEntrepot(id) {
  const entrepots = getEntrepots();
  const index = entrepots.findIndex(e => e.id === id);
  
  if (index !== -1) {
    const entrepotSupprime = entrepots.splice(index, 1)[0];
    sauvegarderEntrepots(entrepots);
    console.log('Entrepôt supprimé:', entrepotSupprime);
    return true;
  }
  
  console.error('Entrepôt non trouvé');
  return false;
}

// ===== OPÉRATIONS CRUD POUR COMMANDES =====

function ajouterCommande(commande) {
  const commandes = getCommandes();
  
  // Générer un nouvel ID (format: c3, c4, etc.)
  const dernierNumero = commandes.length > 0 
    ? Math.max(...commandes.map(c => parseInt(c.id.substring(1)))) 
    : 0;
  const nouvelId = 'c' + (dernierNumero + 1);
  
  // Générer numéro de commande
  const annee = new Date().getFullYear();
  const numero = String(dernierNumero + 1).padStart(3, '0');
  
  commande.id = nouvelId;
  commande.numero_commande = `CMD-${annee}-${numero}`;
  commande.date_commande = commande.date_commande || new Date().toISOString();
  commande.statut = commande.statut || "En attente";
  
  commandes.push(commande);
  sauvegarderCommandes(commandes);
  
  console.log('Commande ajoutée:', commande);
  return commande;
}

function getCommandeParId(id) {
  const commandes = getCommandes();
  return commandes.find(c => c.id === id);
}

function modifierCommande(id, nouvellesDonnees) {
  const commandes = getCommandes();
  const index = commandes.findIndex(c => c.id === id);
  
  if (index !== -1) {
    commandes[index] = { ...commandes[index], ...nouvellesDonnees };
    sauvegarderCommandes(commandes);
    console.log('Commande modifiée:', commandes[index]);
    return commandes[index];
  }
  
  console.error('Commande non trouvée');
  return null;
}

function supprimerCommande(id) {
  const commandes = getCommandes();
  const index = commandes.findIndex(c => c.id === id);
  
  if (index !== -1) {
    const commandeSupprimee = commandes.splice(index, 1)[0];
    sauvegarderCommandes(commandes);
    console.log('Commande supprimée:', commandeSupprimee);
    return true;
  }
  
  console.error('Commande non trouvée');
  return false;
}

// ===== CRUD UTILISATEURS =====

// Obtenir un utilisateur par ID
function getUtilisateurParId(id) {
    const users = getUtilisateurs();
    return users.find(u => u.id === id);
}

// Ajouter un utilisateur
function ajouterUtilisateur(userData) {
    const users = getUtilisateurs();
    
    // Vérifier si le username existe déjà
    if (users.find(u => u.username === userData.username)) {
        alert('⚠️ Ce nom d\'utilisateur existe déjà !');
        return false;
    }
    
    // Vérifier si l'email existe déjà
    if (users.find(u => u.email === userData.email)) {
        alert('⚠️ Cet email existe déjà !');
        return false;
    }
    
    // Générer un nouvel ID
    const newId = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
    
    const newUser = {
        id: newId,
        username: userData.username,
        password: userData.password,
        nom: userData.nom,
        email: userData.email,
        role: userData.role,
        statut: userData.statut !== undefined ? userData.statut : true,
        date_creation: new Date().toISOString()
    };
    
    users.push(newUser);
    sauvegarderUtilisateurs(users);
    return true;
}

// Modifier un utilisateur
function modifierUtilisateur(id, userData) {
    const users = getUtilisateurs();
    const index = users.findIndex(u => u.id === id);
    
    if (index === -1) {
        alert('Utilisateur non trouvé !');
        return false;
    }
    
    // Vérifier si le username existe déjà (sauf pour l'utilisateur actuel)
    const existingUser = users.find(u => u.username === userData.username && u.id !== id);
    if (existingUser) {
        alert('⚠️ Ce nom d\'utilisateur existe déjà !');
        return false;
    }
    
    // Vérifier si l'email existe déjà (sauf pour l'utilisateur actuel)
    const existingEmail = users.find(u => u.email === userData.email && u.id !== id);
    if (existingEmail) {
        alert('⚠️ Cet email existe déjà !');
        return false;
    }
    
    users[index] = {
        ...users[index],
        username: userData.username,
        password: userData.password,
        nom: userData.nom,
        email: userData.email,
        role: userData.role,
        statut: userData.statut
    };
    
    sauvegarderUtilisateurs(users);
    return true;
}

// Supprimer un utilisateur
function supprimerUtilisateur(id) {
    const users = getUtilisateurs();
    const userConnecte = getUtilisateurConnecte();
    
    // Empêcher de se supprimer soi-même
    if (userConnecte && userConnecte.id === id) {
        alert('⚠️ Vous ne pouvez pas supprimer votre propre compte !');
        return false;
    }
    
    const filteredUsers = users.filter(u => u.id !== id);
    sauvegarderUtilisateurs(filteredUsers);
    return true;
}