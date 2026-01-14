// ===== VARIABLES GLOBALES =====
let categoriesFiltrees = [];
let categoriesAffichees = [];
let pageActuelle = 1;
let categoriesParPage = 10;
let modeEdition = false;

// ===== INITIALISATION =====
window.onload = async function() {
    await initialiserPage();
};

// ===== INITIALISATION PAGE =====
async function initialiserPage() {
    let categories = getCategories();
    if (categories.length === 0) {
        await initialiserDonnees();
        categories = getCategories();
    }

    categoriesFiltrees = [...categories];
    categoriesAffichees = [...categories];
    afficherCategories();
    
    // AJOUTER :
    appliquerPermissions('categories');
    afficherRoleUtilisateur();
}

// LE RESTE DU FICHIER RESTE IDENTIQUE


// ===== AFFICHER CATÉGORIES =====
function afficherCategories() {
    const tbody = document.getElementById('categoriesTableBody');
    tbody.innerHTML = '';

    // Pagination
    const debut = (pageActuelle - 1) * categoriesParPage;
    const fin = debut + categoriesParPage;
    const categoriesPage = categoriesAffichees.slice(debut, fin);

    if (categoriesPage.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 30px;">Aucune catégorie trouvée</td></tr>';
        afficherPagination();
        return;
    }

    categoriesPage.forEach(categorie => {
        const tr = document.createElement('tr');
        const dateFormatee = new Date(categorie.date_creation).toLocaleDateString('fr-FR');
        
        tr.innerHTML = `
            <td>${categorie.id}</td>
            <td><strong>${categorie.nom}</strong></td>
            <td><span style="color: #666;">${categorie.slug}</span></td>
            <td>${dateFormatee}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-warning btn-sm" onclick="ouvrirModalModification(${categorie.id})">✏️ Modifier</button>
                    <button class="btn btn-danger btn-sm" onclick="confirmerSuppression(${categorie.id})">🗑️ Supprimer</button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });

    afficherPagination();
}

// ===== PAGINATION =====
function afficherPagination() {
    const totalPages = Math.ceil(categoriesAffichees.length / categoriesParPage);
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
    info.textContent = `Page ${pageActuelle} sur ${totalPages || 1} (${categoriesAffichees.length} catégories)`;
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
    afficherCategories();
}

// ===== FILTRES =====
function appliquerFiltres() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();

    const categories = getCategories();
    
    categoriesFiltrees = categories.filter(c => {
        return c.nom.toLowerCase().includes(searchTerm) || 
               c.slug.toLowerCase().includes(searchTerm);
    });

    categoriesAffichees = [...categoriesFiltrees];
    appliquerTri();
    pageActuelle = 1;
    afficherCategories();
}

// ===== TRI =====
function appliquerTri() {
    const triSelect = document.getElementById('triSelect').value;
    
    switch(triSelect) {
        case 'nom-asc':
            categoriesAffichees.sort((a, b) => a.nom.localeCompare(b.nom));
            break;
        case 'nom-desc':
            categoriesAffichees.sort((a, b) => b.nom.localeCompare(a.nom));
            break;
        case 'date-asc':
            categoriesAffichees.sort((a, b) => new Date(a.date_creation) - new Date(b.date_creation));
            break;
        case 'date-desc':
            categoriesAffichees.sort((a, b) => new Date(b.date_creation) - new Date(a.date_creation));
            break;
    }
    
    afficherCategories();
}

function reinitialiserFiltres() {
    document.getElementById('searchInput').value = '';
    document.getElementById('triSelect').value = 'nom-asc';
    
    categoriesAffichees = [...getCategories()];
    categoriesFiltrees = [...categoriesAffichees];
    pageActuelle = 1;
    afficherCategories();
}

// ===== MODAL AJOUT =====
function ouvrirModalAjout() {if (!hasPermission('categories', 'create')) {
        alert('⛔ Accès refusé : Vous n\'avez pas la permission de créer des catégories.');
        return;
    }
    modeEdition = false;
    document.getElementById('modalTitle').textContent = 'Ajouter une catégorie';
    document.getElementById('formCategorie').reset();
    document.getElementById('categorieId').value = '';
    document.getElementById('modalCategorie').style.display = 'block';
}

// ===== MODAL MODIFICATION =====
function ouvrirModalModification(id) {
       if (!hasPermission('categories', 'update')) {
        alert('⛔ Accès refusé : Vous n\'avez pas la permission de modifier des catégories.');
        return;
    }
    modeEdition = true;
    const categories = getCategories();
    const categorie = categories.find(c => c.id === id);
    
    if (!categorie) {
        alert('Catégorie non trouvée !');
        return;
    }

    document.getElementById('modalTitle').textContent = 'Modifier la catégorie';
    document.getElementById('categorieId').value = categorie.id;
    document.getElementById('nom').value = categorie.nom;
    
    document.getElementById('modalCategorie').style.display = 'block';
}

// ===== FERMER MODAL =====
function fermerModal() {
    
    document.getElementById('modalCategorie').style.display = 'none';
}

// ===== SOUMETTRE FORMULAIRE =====
function soumettreFormulaire(event) {
    event.preventDefault();
    
    const nom = document.getElementById('nom').value;
    
    const categorieData = {
        nom: nom
    };

    if (modeEdition) {
        const id = parseInt(document.getElementById('categorieId').value);
        modifierCategorie(id, categorieData);
        alert('Catégorie modifiée avec succès !');
    } else {
        ajouterCategorie(categorieData);
        alert('Catégorie ajoutée avec succès !');
    }

    fermerModal();
    categoriesAffichees = [...getCategories()];
    categoriesFiltrees = [...categoriesAffichees];
    afficherCategories();
}

// ===== SUPPRIMER =====
function confirmerSuppression(id) {
     if (!hasPermission('categories', 'delete')) {
        alert('⛔ Accès refusé : Vous n\'avez pas la permission de supprimer des catégories.');
        return;
    }
    const categories = getCategories();
    const categorie = categories.find(c => c.id === id);
    
    if (!categorie) {
        alert('Catégorie non trouvée !');
        return;
    }

    if (confirm(`Êtes-vous sûr de vouloir supprimer la catégorie "${categorie.nom}" ?`)) {
        supprimerCategorie(id);
        alert('Catégorie supprimée avec succès !');
        categoriesAffichees = [...getCategories()];
        categoriesFiltrees = [...categoriesAffichees];
        afficherCategories();
    }
}

// ===== EXPORT CSV =====
function exporterCSV() {
    const categories = categoriesAffichees;
    
    if (categories.length === 0) {
        alert('Aucune catégorie à exporter !');
        return;
    }

    // En-têtes CSV
    let csv = 'ID,Nom,Slug,Date de création\n';
    
    // Données
    categories.forEach(c => {
        csv += `${c.id},"${c.nom}","${c.slug}","${c.date_creation}"\n`;
    });

    // Télécharger
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `categories_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    
    alert('Export CSV réussi !');
}

// Fermer modal si clic en dehors
window.onclick = function(event) {
    const modal = document.getElementById('modalCategorie');
    if (event.target === modal) {
        fermerModal();
    }
}