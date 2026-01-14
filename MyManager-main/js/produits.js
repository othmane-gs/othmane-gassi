// ===== VARIABLES GLOBALES =====
let produitsFiltres = [];
let produitsAffiches = [];
let pageActuelle = 1;
let produitsParPage = 10;
let modeEdition = false;

// ===== INITIALISATION =====
window.onload = async function() {
    await initialiserPage();
};

// ===== INITIALISATION PAGE =====
async function initialiserPage() {
    // Charger les données si nécessaire
    let produits = getProduits();
    if (produits.length === 0) {
        await initialiserDonnees();
        produits = getProduits();
    }

    // Charger les catégories dans les filtres
    chargerCategories();

    // Initialiser l'affichage
    produitsFiltres = [...produits];
    produitsAffiches = [...produits];
    afficherProduits();
    
    // Appliquer les permissions
    appliquerPermissions('products');
    afficherRoleUtilisateur();
}

// ===== CHARGER CATÉGORIES DANS LES SELECTS =====
function chargerCategories() {
    const categories = getCategories();
    
    // Vérifier que les éléments existent
    const categorieFilter = document.getElementById('categorieFilter');
    const categorieSelect = document.getElementById('categorieId');
    
    if (!categorieFilter || !categorieSelect) {
        console.warn('Éléments de catégories non trouvés sur cette page');
        return;
    }
    
    // Remplir le filtre de catégorie
    categorieFilter.innerHTML = '<option value="">Toutes les catégories</option>';
    
    categories.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat.slug;
        option.textContent = cat.nom;
        categorieFilter.appendChild(option);
    });

    // Remplir le select du formulaire
    categorieSelect.innerHTML = '<option value="">Sélectionner...</option>';
    
    categories.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat.slug;
        option.textContent = cat.nom;
        categorieSelect.appendChild(option);
    });
}

// ===== AFFICHER PRODUITS =====
function afficherProduits() {
    const tbody = document.getElementById('produitsTableBody');
    tbody.innerHTML = '';

    // Pagination
    const debut = (pageActuelle - 1) * produitsParPage;
    const fin = debut + produitsParPage;
    const produitsPage = produitsAffiches.slice(debut, fin);

    if (produitsPage.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" style="text-align: center; padding: 30px;">Aucun produit trouvé</td></tr>';
        afficherPagination();
        return;
    }

    produitsPage.forEach(produit => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${produit.id}</td>
            <td><img src="${produit.image_url || 'https://via.placeholder.com/50'}" alt="${produit.nom}"></td>
            <td>${produit.nom}</td>
            <td>${produit.SKU}</td>
            <td>${produit.categorieId}</td>
            <td>${produit.price.toFixed(2)}</td>
            <td>${produit.seuil_alerte}</td>
            <td>
                <span class="badge ${produit.statut ? 'badge-success' : 'badge-danger'}">
                    ${produit.statut ? 'Actif' : 'Inactif'}
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-info btn-sm" onclick="voirDetails(${produit.id})">👁️ Voir</button>
                    <button class="btn btn-warning btn-sm" onclick="ouvrirModalModification(${produit.id})">✏️ Modifier</button>
                    <button class="btn btn-danger btn-sm" onclick="confirmerSuppression(${produit.id})">🗑️ Supprimer</button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });

    afficherPagination();
}

// ===== PAGINATION =====
function afficherPagination() {
    const totalPages = Math.ceil(produitsAffiches.length / produitsParPage);
    const paginationDiv = document.getElementById('pagination');
    paginationDiv.innerHTML = '';

    // Bouton Précédent
    const btnPrev = document.createElement('button');
    btnPrev.textContent = '← Précédent';
    btnPrev.disabled = pageActuelle === 1;
    btnPrev.onclick = () => changerPage(pageActuelle - 1);
    paginationDiv.appendChild(btnPrev);

    // Info page
    const info = document.createElement('span');
    info.className = 'pagination-info';
    info.textContent = `Page ${pageActuelle} sur ${totalPages || 1} (${produitsAffiches.length} produits)`;
    paginationDiv.appendChild(info);

    // Bouton Suivant
    const btnNext = document.createElement('button');
    btnNext.textContent = 'Suivant →';
    btnNext.disabled = pageActuelle === totalPages || totalPages === 0;
    btnNext.onclick = () => changerPage(pageActuelle + 1);
    paginationDiv.appendChild(btnNext);
}

function changerPage(nouvellePage) {
    pageActuelle = nouvellePage;
    afficherProduits();
}

// ===== FILTRES =====
function appliquerFiltres() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const categorieSelectionnee = document.getElementById('categorieFilter').value;

    const produits = getProduits();
    
    produitsFiltres = produits.filter(p => {
        const matchSearch = p.nom.toLowerCase().includes(searchTerm) || 
                          p.SKU.toLowerCase().includes(searchTerm);
        
        const matchCategorie = !categorieSelectionnee || p.categorieId === categorieSelectionnee;
        
        return matchSearch && matchCategorie;
    });

    produitsAffiches = [...produitsFiltres];
    appliquerTri();
    pageActuelle = 1;
    afficherProduits();
}

// ===== TRI =====
function appliquerTri() {
    const triSelect = document.getElementById('triSelect').value;
    
    switch(triSelect) {
        case 'nom-asc':
            produitsAffiches.sort((a, b) => a.nom.localeCompare(b.nom));
            break;
        case 'nom-desc':
            produitsAffiches.sort((a, b) => b.nom.localeCompare(a.nom));
            break;
        case 'price-asc':
            produitsAffiches.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            produitsAffiches.sort((a, b) => b.price - a.price);
            break;
    }
    
    afficherProduits();
}

function reinitialiserFiltres() {
    document.getElementById('searchInput').value = '';
    document.getElementById('categorieFilter').value = '';
    document.getElementById('triSelect').value = 'nom-asc';
    
    produitsAffiches = [...getProduits()];
    produitsFiltres = [...produitsAffiches];
    pageActuelle = 1;
    afficherProduits();
}

// ===== MODAL AJOUT =====
function ouvrirModalAjout() {
    // VÉRIFICATION DE PERMISSION
    if (!hasPermission('products', 'create')) {
        alert('⛔ Accès refusé : Vous n\'avez pas la permission de créer des produits.');
        return;
    }
    
    modeEdition = false;
    document.getElementById('modalTitle').textContent = 'Ajouter un produit';
    document.getElementById('formProduit').reset();
    document.getElementById('produitId').value = '';
    document.getElementById('statut').checked = true;
    document.getElementById('modalProduit').style.display = 'block';
}

// ===== MODAL MODIFICATION =====
function ouvrirModalModification(id) {
    // VÉRIFICATION DE PERMISSION
    if (!hasPermission('products', 'update')) {
        alert('⛔ Accès refusé : Vous n\'avez pas la permission de modifier des produits.');
        return;
    }
    
    modeEdition = true;
    const produit = getProduitParId(id);
    
    if (!produit) {
        alert('Produit non trouvé !');
        return;
    }

    document.getElementById('modalTitle').textContent = 'Modifier le produit';
    document.getElementById('produitId').value = produit.id;
    document.getElementById('nom').value = produit.nom;
    document.getElementById('SKU').value = produit.SKU;
    document.getElementById('price').value = produit.price;
    document.getElementById('categorieId').value = produit.categorieId;
    document.getElementById('seuil_alerte').value = produit.seuil_alerte;
    document.getElementById('description').value = produit.description || '';
    document.getElementById('image_url').value = produit.image_url || '';
    document.getElementById('statut').checked = produit.statut;
    
    document.getElementById('modalProduit').style.display = 'block';
}

// ===== FERMER MODAL =====
function fermerModal() {
    document.getElementById('modalProduit').style.display = 'none';
}

// ===== SOUMETTRE FORMULAIRE =====
function soumettreFormulaire(event) {
    event.preventDefault();
    
    const produitData = {
        nom: document.getElementById('nom').value,
        SKU: document.getElementById('SKU').value,
        price: parseFloat(document.getElementById('price').value),
        categorieId: document.getElementById('categorieId').value,
        seuil_alerte: parseInt(document.getElementById('seuil_alerte').value),
        description: document.getElementById('description').value,
        image_url: document.getElementById('image_url').value,
        statut: document.getElementById('statut').checked
    };

    if (modeEdition) {
        const id = parseInt(document.getElementById('produitId').value);
        modifierProduit(id, produitData);
        alert('Produit modifié avec succès !');
    } else {
        ajouterProduit(produitData);
        alert('Produit ajouté avec succès !');
    }

    fermerModal();
    produitsAffiches = [...getProduits()];
    produitsFiltres = [...produitsAffiches];
    afficherProduits();
}

// ===== VOIR DÉTAILS =====
function voirDetails(id) {
    const produit = getProduitParId(id);
    
    if (!produit) {
        alert('Produit non trouvé !');
        return;
    }

    alert(`
DÉTAILS DU PRODUIT

ID: ${produit.id}
Nom: ${produit.nom}
SKU: ${produit.SKU}
Prix: ${produit.price} DH
Catégorie: ${produit.categorieId}
Seuil d'alerte: ${produit.seuil_alerte}
Description: ${produit.description || 'N/A'}
Statut: ${produit.statut ? 'Actif' : 'Inactif'}
Date création: ${new Date(produit.date_creation).toLocaleDateString('fr-FR')}
    `);
}

// ===== SUPPRIMER =====
function confirmerSuppression(id) {
    // VÉRIFICATION DE PERMISSION
    if (!hasPermission('products', 'delete')) {
        alert('⛔ Accès refusé : Vous n\'avez pas la permission de supprimer des produits.');
        return;
    }
    
    const produit = getProduitParId(id);
    
    if (!produit) {
        alert('Produit non trouvé !');
        return;
    }

    if (confirm(`Êtes-vous sûr de vouloir supprimer le produit "${produit.nom}" ?`)) {
        supprimerProduit(id);
        alert('Produit supprimé avec succès !');
        produitsAffiches = [...getProduits()];
        produitsFiltres = [...produitsAffiches];
        afficherProduits();
    }
}

// ===== EXPORT CSV =====
function exporterCSV() {
    const produits = produitsAffiches;
    
    if (produits.length === 0) {
        alert('Aucun produit à exporter !');
        return;
    }

    // En-têtes CSV
    let csv = 'ID,Nom,SKU,Prix,Catégorie,Seuil Alerte,Description,Statut,Date Création\n';
    
    // Données
    produits.forEach(p => {
        csv += `${p.id},"${p.nom}","${p.SKU}",${p.price},"${p.categorieId}",${p.seuil_alerte},"${p.description || ''}","${p.statut ? 'Actif' : 'Inactif'}","${p.date_creation}"\n`;
    });

    // Télécharger
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `produits_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    
    alert('Export CSV réussi !');
}

// Fermer modal si clic en dehors
window.onclick = function(event) {
    const modal = document.getElementById('modalProduit');
    if (event.target === modal) {
        fermerModal();
    }
}