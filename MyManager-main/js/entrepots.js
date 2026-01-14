// ===== VARIABLES GLOBALES =====
let entrepotsFiltres = [];
let entrepotsAffiches = [];
let pageActuelle = 1;
let entrepotsParPage = 10;
let modeEdition = false;

// ===== INITIALISATION =====
window.onload = async function() {
    await initialiserPage();
};

// ===== INITIALISATION PAGE =====
async function initialiserPage() {
    let entrepots = getEntrepots();
    if (entrepots.length === 0) {
        await initialiserDonnees();
        entrepots = getEntrepots();
    }

    chargerVilles();
    entrepotsFiltres = [...entrepots];
    entrepotsAffiches = [...entrepots];
    afficherEntrepots();
    
    // AJOUTER :
    appliquerPermissions('warehouses');
    afficherRoleUtilisateur();
}


// ===== CHARGER VILLES DANS LE FILTRE =====
function chargerVilles() {
    const entrepots = getEntrepots();
    const villes = [...new Set(entrepots.map(e => e.ville))].sort();
    
    const villeFilter = document.getElementById('villeFilter');
    
    // Vérifier que l'élément existe
    if (!villeFilter) {
        console.warn('Élément villeFilter non trouvé sur cette page');
        return;
    }
    
    villeFilter.innerHTML = '<option value="">Toutes les villes</option>';
    villes.forEach(ville => {
        const option = document.createElement('option');
        option.value = ville;
        option.textContent = ville;
        villeFilter.appendChild(option);
    });
}

// ===== AFFICHER ENTREPÔTS =====
function afficherEntrepots() {
    const tbody = document.getElementById('entrepotsTableBody');
    tbody.innerHTML = '';

    // Pagination
    const debut = (pageActuelle - 1) * entrepotsParPage;
    const fin = debut + entrepotsParPage;
    const entrepotsPage = entrepotsAffiches.slice(debut, fin);

    if (entrepotsPage.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 30px;">Aucun entrepôt trouvé</td></tr>';
        afficherPagination();
        return;
    }

    entrepotsPage.forEach(entrepot => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${entrepot.id}</td>
            <td><strong>${entrepot.nom}</strong></td>
            <td>${entrepot.adresse}</td>
            <td>${entrepot.ville}</td>
            <td>${entrepot.capacite_max.toLocaleString()} unités</td>
            <td>
                <span class="badge ${entrepot.statut ? 'badge-success' : 'badge-danger'}">
                    ${entrepot.statut ? 'Actif' : 'Inactif'}
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-info btn-sm" onclick="voirDetails('${entrepot.id}')">👁️ Voir</button>
                    <button class="btn btn-warning btn-sm" onclick="ouvrirModalModification('${entrepot.id}')">✏️ Modifier</button>
                    <button class="btn btn-danger btn-sm" onclick="confirmerSuppression('${entrepot.id}')">🗑️ Supprimer</button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });

    afficherPagination();
}

// ===== PAGINATION =====
function afficherPagination() {
    const totalPages = Math.ceil(entrepotsAffiches.length / entrepotsParPage);
    const paginationDiv = document.getElementById('pagination');
    paginationDiv.innerHTML = '';

    const btnPrev = document.createElement('button');
    btnPrev.textContent = '← Précédent';
    btnPrev.disabled = pageActuelle === 1;
    btnPrev.onclick = () => changerPage(pageActuelle - 1);
    paginationDiv.appendChild(btnPrev);

    const info = document.createElement('span');
    info.className = 'pagination-info';
    info.textContent = `Page ${pageActuelle} sur ${totalPages || 1} (${entrepotsAffiches.length} entrepôts)`;
    paginationDiv.appendChild(info);

    const btnNext = document.createElement('button');
    btnNext.textContent = 'Suivant →';
    btnNext.disabled = pageActuelle === totalPages || totalPages === 0;
    btnNext.onclick = () => changerPage(pageActuelle + 1);
    paginationDiv.appendChild(btnNext);
}

function changerPage(nouvellePage) {
    pageActuelle = nouvellePage;
    afficherEntrepots();
}

// ===== FILTRES =====
function appliquerFiltres() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const villeSelectionnee = document.getElementById('villeFilter').value;
    const statutSelectionne = document.getElementById('statutFilter').value;

    const entrepots = getEntrepots();
    
    entrepotsFiltres = entrepots.filter(e => {
        const matchSearch = e.nom.toLowerCase().includes(searchTerm) || 
                          e.ville.toLowerCase().includes(searchTerm);
        const matchVille = !villeSelectionnee || e.ville === villeSelectionnee;
        const matchStatut = !statutSelectionne || e.statut.toString() === statutSelectionne;
        
        return matchSearch && matchVille && matchStatut;
    });

    entrepotsAffiches = [...entrepotsFiltres];
    appliquerTri();
    pageActuelle = 1;
    afficherEntrepots();
}

// ===== TRI =====
function appliquerTri() {
    const triSelect = document.getElementById('triSelect').value;
    
    switch(triSelect) {
        case 'nom-asc':
            entrepotsAffiches.sort((a, b) => a.nom.localeCompare(b.nom));
            break;
        case 'nom-desc':
            entrepotsAffiches.sort((a, b) => b.nom.localeCompare(a.nom));
            break;
        case 'capacite-asc':
            entrepotsAffiches.sort((a, b) => a.capacite_max - b.capacite_max);
            break;
        case 'capacite-desc':
            entrepotsAffiches.sort((a, b) => b.capacite_max - a.capacite_max);
            break;
    }
    
    afficherEntrepots();
}

function reinitialiserFiltres() {
    document.getElementById('searchInput').value = '';
    document.getElementById('villeFilter').value = '';
    document.getElementById('statutFilter').value = '';
    document.getElementById('triSelect').value = 'nom-asc';
    
    entrepotsAffiches = [...getEntrepots()];
    entrepotsFiltres = [...entrepotsAffiches];
    pageActuelle = 1;
    afficherEntrepots();
}

// ===== MODAL AJOUT =====
function ouvrirModalAjout() {
    if (!hasPermission('warehouses', 'create')) {
        alert('⛔ Accès refusé : Vous n\'avez pas la permission de créer des entrepôts.');
        return;
    }
    modeEdition = false;
    document.getElementById('modalTitle').textContent = 'Ajouter un entrepôt';
    document.getElementById('formEntrepot').reset();
    document.getElementById('entrepotId').value = '';
    document.getElementById('statut').checked = true;
    document.getElementById('modalEntrepot').style.display = 'block';
}

// ===== MODAL MODIFICATION =====
function ouvrirModalModification(id) {
     if (!hasPermission('warehouses', 'update')) {
        alert('⛔ Accès refusé : Vous n\'avez pas la permission de modifier des entrepôts.');
        return;
    }
    modeEdition = true;
    const entrepot = getEntrepotParId(id);
    
    if (!entrepot) {
        alert('Entrepôt non trouvé !');
        return;
    }

    document.getElementById('modalTitle').textContent = 'Modifier l\'entrepôt';
    document.getElementById('entrepotId').value = entrepot.id;
    document.getElementById('nom').value = entrepot.nom;
    document.getElementById('adresse').value = entrepot.adresse;
    document.getElementById('ville').value = entrepot.ville;
    document.getElementById('capacite_max').value = entrepot.capacite_max;
    document.getElementById('statut').checked = entrepot.statut;
    
    document.getElementById('modalEntrepot').style.display = 'block';
}

// ===== FERMER MODAL =====
function fermerModal() {
    document.getElementById('modalEntrepot').style.display = 'none';
}

// ===== SOUMETTRE FORMULAIRE =====
function soumettreFormulaire(event) {
    event.preventDefault();
    
    const entrepotData = {
        nom: document.getElementById('nom').value,
        adresse: document.getElementById('adresse').value,
        ville: document.getElementById('ville').value,
        capacite_max: parseInt(document.getElementById('capacite_max').value),
        statut: document.getElementById('statut').checked
    };

    if (modeEdition) {
        const id = document.getElementById('entrepotId').value;
        modifierEntrepot(id, entrepotData);
        alert('Entrepôt modifié avec succès !');
    } else {
        ajouterEntrepot(entrepotData);
        alert('Entrepôt ajouté avec succès !');
    }

    fermerModal();
    
    // Recharger les villes
    const villeFilter = document.getElementById('villeFilter');
    const villeSelectionnee = villeFilter.value;
    villeFilter.innerHTML = '<option value="">Toutes les villes</option>';
    chargerVilles();
    villeFilter.value = villeSelectionnee;
    
    // Rafraîchir l'affichage
    entrepotsAffiches = [...getEntrepots()];
    entrepotsFiltres = [...entrepotsAffiches];
    afficherEntrepots();
}

// ===== VOIR DÉTAILS =====
function voirDetails(id) {
    const entrepot = getEntrepotParId(id);
    
    if (!entrepot) {
        alert('Entrepôt non trouvé !');
        return;
    }

    // Calculer le stock actuel
    const produitEntrepot = getProduitEntrepot();
    const stockActuel = produitEntrepot
        .filter(pe => pe.entrepot_id === id)
        .reduce((sum, pe) => sum + pe.quantite, 0);
    
    const tauxRemplissage = ((stockActuel / entrepot.capacite_max) * 100).toFixed(1);

    alert(`
DÉTAILS DE L'ENTREPÔT

Nom: ${entrepot.nom}
Adresse: ${entrepot.adresse}
Ville: ${entrepot.ville}
Capacité maximale: ${entrepot.capacite_max.toLocaleString()} unités
Stock actuel: ${stockActuel.toLocaleString()} unités
Taux de remplissage: ${tauxRemplissage}%
Statut: ${entrepot.statut ? 'Actif' : 'Inactif'}
Date création: ${new Date(entrepot.date_creation).toLocaleDateString('fr-FR')}
    `);
}

// ===== SUPPRIMER =====
function confirmerSuppression(id) {
     if (!hasPermission('warehouses', 'delete')) {
        alert('⛔ Accès refusé : Vous n\'avez pas la permission de supprimer des entrepôts.');
        return;
    }
    const entrepot = getEntrepotParId(id);
    
    if (!entrepot) {
        alert('Entrepôt non trouvé !');
        return;
    }

    if (confirm(`Êtes-vous sûr de vouloir supprimer l'entrepôt "${entrepot.nom}" ?`)) {
        supprimerEntrepot(id);
        alert('Entrepôt supprimé avec succès !');
        entrepotsAffiches = [...getEntrepots()];
        entrepotsFiltres = [...entrepotsAffiches];
        afficherEntrepots();
    }
}

// ===== EXPORT CSV =====
function exporterCSV() {
    const entrepots = entrepotsAffiches;
    
    if (entrepots.length === 0) {
        alert('Aucun entrepôt à exporter !');
        return;
    }

    let csv = 'ID,Nom,Adresse,Ville,Capacité Max,Statut,Date Création\n';
    
    entrepots.forEach(e => {
        csv += `${e.id},"${e.nom}","${e.adresse}","${e.ville}",${e.capacite_max},"${e.statut ? 'Actif' : 'Inactif'}","${e.date_creation}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `entrepots_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    
    alert('Export CSV réussi !');
}

// Fermer modal si clic en dehors
window.onclick = function(event) {
    const modal = document.getElementById('modalEntrepot');
    if (event.target === modal) {
        fermerModal();
    }
}