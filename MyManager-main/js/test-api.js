// Fonction pour afficher les produits
function fetchProduits() {
  fetchProduitsAPI().then(produits => {
    console.log('Produits:', produits);
    document.getElementById('resultat').innerHTML = 
      '<h2>Produits mappés :</h2>' +
      '<pre>' + JSON.stringify(produits, null, 2) + '</pre>';
  });
}

// Fonction pour afficher les catégories
function fetchCategories() {
  fetchCategoriesAPI().then(categories => {
    console.log('Catégories:', categories);
    document.getElementById('resultat').innerHTML = 
      '<h2>Catégories mappées :</h2>' +
      '<pre>' + JSON.stringify(categories, null, 2) + '</pre>';
  });
}

// Fonction pour afficher les fournisseurs
function fetchFournisseurs() {
  fetchFournisseursAPI().then(fournisseurs => {
    console.log('Fournisseurs:', fournisseurs);
    document.getElementById('resultat').innerHTML = 
      '<h2>Fournisseurs mappés :</h2>' +
      '<pre>' + JSON.stringify(fournisseurs, null, 2) + '</pre>';
  });
}

// Fonction pour afficher les entrepôts
function fetchEntrepots() {
  fetchEntrepotsLocal().then(entrepots => {
    console.log('Entrepôts:', entrepots);
    document.getElementById('resultat').innerHTML = 
      '<h2>Entrepôts :</h2>' +
      '<pre>' + JSON.stringify(entrepots, null, 2) + '</pre>';
  });
}

// Fonction pour afficher les commandes
function fetchCommandes() {
  fetchCommandesLocal().then(commandes => {
    console.log('Commandes:', commandes);
    document.getElementById('resultat').innerHTML = 
      '<h2>Commandes :</h2>' +
      '<pre>' + JSON.stringify(commandes, null, 2) + '</pre>';
  });
}

// Fonction pour afficher produit_entrepot
function fetchProduitEntrepot() {
  fetchProduitEntrepotLocal().then(data => {
    console.log('Produit_Entrepot:', data);
    document.getElementById('resultat').innerHTML = 
      '<h2>Produit_Entrepot :</h2>' +
      '<pre>' + JSON.stringify(data, null, 2) + '</pre>';
  });
}

// Afficher les produits stockés
function afficherProduitsStockes() {
  const produits = getProduits();
  document.getElementById('resultat').innerHTML = 
    '<h2>Produits stockés en LocalStorage :</h2>' +
    '<p>Total: ' + produits.length + ' produits</p>' +
    '<pre>' + JSON.stringify(produits, null, 2) + '</pre>';
}

// Ajouter un produit via formulaire
function ajouterProduitForm() {
  const nom = document.getElementById('nom').value;
  const SKU = document.getElementById('SKU').value;
  const price = parseFloat(document.getElementById('price').value);
  const description = document.getElementById('description').value;
  
  if (!nom || !SKU || !price) {
    alert('Veuillez remplir tous les champs obligatoires !');
    return;
  }
  
  const nouveauProduit = {
    nom: nom,
    SKU: SKU,
    price: price,
    categorieId: 1,
    description: description,
    seuil_alerte: 10,
    image_url: "",
    statut: true
  };
  
  ajouterProduit(nouveauProduit);
  
  // Vider les champs
  document.getElementById('nom').value = '';
  document.getElementById('SKU').value = '';
  document.getElementById('price').value = '';
  document.getElementById('description').value = '';
  
  // Afficher le résultat
  afficherProduitsStockes();
  alert('Produit ajouté avec succès !');
}

// Modifier un produit via formulaire
function modifierProduitForm() {
  const id = parseInt(document.getElementById('modif_id').value);
  const nouveauPrix = parseFloat(document.getElementById('modif_price').value);
  
  if (!id || !nouveauPrix) {
    alert('Veuillez remplir tous les champs !');
    return;
  }
  
  const resultat = modifierProduit(id, { price: nouveauPrix });
  
  if (resultat) {
    afficherProduitsStockes();
    alert('Produit modifié avec succès !');
  } else {
    alert('Produit non trouvé !');
  }
  
  document.getElementById('modif_id').value = '';
  document.getElementById('modif_price').value = '';
}

// Supprimer un produit via formulaire
function supprimerProduitForm() {
  const id = parseInt(document.getElementById('suppr_id').value);
  
  if (!id) {
    alert('Veuillez entrer un ID !');
    return;
  }
  
  if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
    const resultat = supprimerProduit(id);
    
    if (resultat) {
      afficherProduitsStockes();
      alert('Produit supprimé avec succès !');
    } else {
      alert('Produit non trouvé !');
    }
  }
  
  document.getElementById('suppr_id').value = '';
}

// Rechercher un produit via formulaire
function rechercherProduitForm() {
  const id = parseInt(document.getElementById('search_id').value);
  
  if (!id) {
    alert('Veuillez entrer un ID !');
    return;
  }
  
  const produit = getProduitParId(id);
  
  if (produit) {
    document.getElementById('resultat').innerHTML = 
      '<h2>Produit trouvé :</h2>' +
      '<pre>' + JSON.stringify(produit, null, 2) + '</pre>';
  } else {
    document.getElementById('resultat').innerHTML = 
      '<h2 style="color: red;">Produit non trouvé !</h2>';
  }
  
  document.getElementById('search_id').value = '';
}
// ===== FONCTIONS CRUD ENTREPOTS =====

function afficherEntrepotsStockes() {
  const entrepots = getEntrepots();
  document.getElementById('resultat').innerHTML = 
    '<h2>Entrepôts stockés :</h2>' +
    '<p>Total: ' + entrepots.length + ' entrepôts</p>' +
    '<pre>' + JSON.stringify(entrepots, null, 2) + '</pre>';
}

function ajouterEntrepotForm() {
  const nom = document.getElementById('ent_nom').value;
  const adresse = document.getElementById('ent_adresse').value;
  const ville = document.getElementById('ent_ville').value;
  const capacite = parseInt(document.getElementById('ent_capacite').value);
  
  if (!nom || !adresse || !ville || !capacite) {
    alert('Veuillez remplir tous les champs !');
    return;
  }
  
  const nouvelEntrepot = {
    nom: nom,
    adresse: adresse,
    ville: ville,
    capacite_max: capacite
  };
  
  ajouterEntrepot(nouvelEntrepot);
  
  // Vider les champs
  document.getElementById('ent_nom').value = '';
  document.getElementById('ent_adresse').value = '';
  document.getElementById('ent_ville').value = '';
  document.getElementById('ent_capacite').value = '';
  
  afficherEntrepotsStockes();
  alert('Entrepôt ajouté avec succès !');
}

function modifierEntrepotForm() {
  const id = document.getElementById('ent_modif_id').value;
  const nouvelleCapacite = parseInt(document.getElementById('ent_modif_capacite').value);
  
  if (!id || !nouvelleCapacite) {
    alert('Veuillez remplir tous les champs !');
    return;
  }
  
  const resultat = modifierEntrepot(id, { capacite_max: nouvelleCapacite });
  
  if (resultat) {
    afficherEntrepotsStockes();
    alert('Entrepôt modifié avec succès !');
  } else {
    alert('Entrepôt non trouvé !');
  }
  
  document.getElementById('ent_modif_id').value = '';
  document.getElementById('ent_modif_capacite').value = '';
}

function supprimerEntrepotForm() {
  const id = document.getElementById('ent_suppr_id').value;
  
  if (!id) {
    alert('Veuillez entrer un ID !');
    return;
  }
  
  if (confirm('Êtes-vous sûr de vouloir supprimer cet entrepôt ?')) {
    const resultat = supprimerEntrepot(id);
    
    if (resultat) {
      afficherEntrepotsStockes();
      alert('Entrepôt supprimé avec succès !');
    } else {
      alert('Entrepôt non trouvé !');
    }
  }
  
  document.getElementById('ent_suppr_id').value = '';
}

// ===== FONCTIONS CRUD COMMANDES =====

function afficherCommandesStockees() {
  const commandes = getCommandes();
  document.getElementById('resultat').innerHTML = 
    '<h2>Commandes stockées :</h2>' +
    '<p>Total: ' + commandes.length + ' commandes</p>' +
    '<pre>' + JSON.stringify(commandes, null, 2) + '</pre>';
}

function ajouterCommandeForm() {
  const fournisseur_id = parseInt(document.getElementById('cmd_fournisseur').value);
  const date_livraison = document.getElementById('cmd_livraison').value;
  const total = parseFloat(document.getElementById('cmd_total').value);
  const statut = document.getElementById('cmd_statut').value;
  
  if (!fournisseur_id || !date_livraison || !total) {
    alert('Veuillez remplir tous les champs !');
    return;
  }
  
  const nouvelleCommande = {
    fournisseur_id: fournisseur_id,
    date_livraison_prevue: date_livraison + 'T00:00:00Z',
    total_commande: total,
    statut: statut
  };
  
  ajouterCommande(nouvelleCommande);
  
  // Vider les champs
  document.getElementById('cmd_fournisseur').value = '';
  document.getElementById('cmd_livraison').value = '';
  document.getElementById('cmd_total').value = '';
  
  afficherCommandesStockees();
  alert('Commande ajoutée avec succès !');
}

function modifierCommandeForm() {
  const id = document.getElementById('cmd_modif_id').value;
  const nouveauStatut = document.getElementById('cmd_modif_statut').value;
  
  if (!id) {
    alert('Veuillez entrer un ID !');
    return;
  }
  
  const resultat = modifierCommande(id, { statut: nouveauStatut });
  
  if (resultat) {
    afficherCommandesStockees();
    alert('Commande modifiée avec succès !');
  } else {
    alert('Commande non trouvée !');
  }
  
  document.getElementById('cmd_modif_id').value = '';
}

function supprimerCommandeForm() {
  const id = document.getElementById('cmd_suppr_id').value;
  
  if (!id) {
    alert('Veuillez entrer un ID !');
    return;
  }
  
  if (confirm('Êtes-vous sûr de vouloir supprimer cette commande ?')) {
    const resultat = supprimerCommande(id);
    
    if (resultat) {
      afficherCommandesStockees();
      alert('Commande supprimée avec succès !');
    } else {
      alert('Commande non trouvée !');
    }
  }
  
  document.getElementById('cmd_suppr_id').value = '';
}