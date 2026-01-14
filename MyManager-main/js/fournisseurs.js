// ===== VARIABLES GLOBALES =====
let fournisseursFiltres = [];
let fournisseursAffiches = [];
let pageActuelle = 1;
let fournisseursParPage = 10;
let modeEdition = false;

// ===== INITIALISATION =====
window.onload = async function() {
    await initialiserPage();
};

// ===== INITIALISATION PAGE =====
async function initialiserPage() {
    let fournisseurs = getFournisseurs();
    if (fournisseurs.length === 0) {
        await initialiserDonnees();
        fournisseurs = getFournisseurs();
    }

    chargerVilles();
    fournisseursFiltres = [...fournisseurs];
    fournisseursAffiches = [...fournisseurs];
    afficherFournisseurs();
    
    // AJOUTER :
    appliquerPermissions('suppliers');
    afficherRoleUtilisateur();
}



// ===== CHARGER VILLES DANS LE FILTRE =====
function chargerVilles() {
    const fournisseurs = getFournisseurs();
    const villes = [...new Set(fournisseurs.map(f => f.ville))].sort();
    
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

// ===== AFFICHER FOURNISSEURS =====
function afficherFournisseurs() {
    const tbody = document.getElementById('fournisseursTableBody');
    tbody.innerHTML = '';

    // Pagination
    const debut = (pageActuelle - 1) * fournisseursParPage;
    const fin = debut + fournisseursParPage;
    const fournisseursPage = fournisseursAffiches.slice(debut, fin);

    if (fournisseursPage.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" style="text-align: center; padding: 30px;">Aucun fournisseur trouvé</td></tr>';
        afficherPagination();
        return;
    }

    fournisseursPage.forEach(fournisseur => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${fournisseur.id}</td>
            <td><strong>${fournisseur.nom}</strong></td>
            <td>${fournisseur.email}</td>
            <td>${fournisseur.telephone}</td>
            <td>${fournisseur.ville}</td>
            <td>${fournisseur.pays}</td>
            <td>
                <span class="badge ${fournisseur.statut ? 'badge-success' : 'badge-danger'}">
                    ${fournisseur.statut ? 'Actif' : 'Inactif'}
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-info btn-sm" onclick="voirDetails(${fournisseur.id})">👁️ Voir</button>
                    <button class="btn btn-warning btn-sm" onclick="ouvrirModalModification(${fournisseur.id})">✏️ Modifier</button>
                    <button class="btn btn-danger btn-sm" onclick="confirmerSuppression(${fournisseur.id})">🗑️ Supprimer</button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });

    afficherPagination();
}

// ===== PAGINATION =====
function afficherPagination() {
    const totalPages = Math.ceil(fournisseursAffiches.length / fournisseursParPage);
    const paginationDiv = document.getElementById('pagination');
    paginationDiv.innerHTML = '';

    const btnPrev = document.createElement('button');
    btnPrev.textContent = '← Précédent';
    btnPrev.disabled = pageActuelle === 1;
    btnPrev.onclick = () => changerPage(pageActuelle - 1);
    paginationDiv.appendChild(btnPrev);

    const info = document.createElement('span');
    info.className = 'pagination-info';
    info.textContent = `Page ${pageActuelle} sur ${totalPages || 1} (${fournisseursAffiches.length} fournisseurs)`;
    paginationDiv.appendChild(info);

    const btnNext = document.createElement('button');
    btnNext.textContent = 'Suivant →';
    btnNext.disabled = pageActuelle === totalPages || totalPages === 0;
    btnNext.onclick = () => changerPage(pageActuelle + 1);
    paginationDiv.appendChild(btnNext);
}

function changerPage(nouvellePage) {
    pageActuelle = nouvellePage;
    afficherFournisseurs();
}

// ===== FILTRES =====
function appliquerFiltres() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const villeSelectionnee = document.getElementById('villeFilter').value;
    const statutSelectionne = document.getElementById('statutFilter').value;

    const fournisseurs = getFournisseurs();
    
    fournisseursFiltres = fournisseurs.filter(f => {
        const matchSearch = f.nom.toLowerCase().includes(searchTerm) || 
                          f.email.toLowerCase().includes(searchTerm) ||
                          f.telephone.toLowerCase().includes(searchTerm);
        const matchVille = !villeSelectionnee || f.ville === villeSelectionnee;
        const matchStatut = !statutSelectionne || f.statut.toString() === statutSelectionne;
        
        return matchSearch && matchVille && matchStatut;
    });

    fournisseursAffiches = [...fournisseursFiltres];
    appliquerTri();
    pageActuelle = 1;
    afficherFournisseurs();
}

// ===== TRI =====
function appliquerTri() {
    const triSelect = document.getElementById('triSelect').value;
    
    switch(triSelect) {
        case 'nom-asc':
            fournisseursAffiches.sort((a, b) => a.nom.localeCompare(b.nom));
            break;
        case 'nom-desc':
            fournisseursAffiches.sort((a, b) => b.nom.localeCompare(a.nom));
            break;
        case 'ville-asc':
            fournisseursAffiches.sort((a, b) => a.ville.localeCompare(b.ville));
            break;
        case 'date-desc':
            fournisseursAffiches.sort((a, b) => new Date(b.date_creation) - new Date(a.date_creation));
            break;
    }
    
    afficherFournisseurs();
}

function reinitialiserFiltres() {
    document.getElementById('searchInput').value = '';
    document.getElementById('villeFilter').value = '';
    document.getElementById('statutFilter').value = '';
    document.getElementById('triSelect').value = 'nom-asc';
    
    fournisseursAffiches = [...getFournisseurs()];
    fournisseursFiltres = [...fournisseursAffiches];
    pageActuelle = 1;
    afficherFournisseurs();
}

// ===== MODAL AJOUT =====
function ouvrirModalAjout() {
    modeEdition = false;
    document.getElementById('modalTitle').textContent = 'Ajouter un fournisseur';
    document.getElementById('formFournisseur').reset();
    document.getElementById('fournisseurId').value = '';
    document.getElementById('statut').checked = true;
    document.getElementById('modalFournisseur').style.display = 'block';
}

// ===== MODAL MODIFICATION =====
function ouvrirModalModification(id) {
    modeEdition = true;
    const fournisseurs = getFournisseurs();
    const fournisseur = fournisseurs.find(f => f.id === id);
    
    if (!fournisseur) {
        alert('Fournisseur non trouvé !');
        return;
    }

    document.getElementById('modalTitle').textContent = 'Modifier le fournisseur';
    document.getElementById('fournisseurId').value = fournisseur.id;
    document.getElementById('nom').value = fournisseur.nom;
    document.getElementById('email').value = fournisseur.email;
    document.getElementById('telephone').value = fournisseur.telephone;
    document.getElementById('adresse').value = fournisseur.adresse;
    document.getElementById('ville').value = fournisseur.ville;
    document.getElementById('pays').value = fournisseur.pays;
    document.getElementById('statut').checked = fournisseur.statut;
    
    document.getElementById('modalFournisseur').style.display = 'block';
}

// ===== FERMER MODAL =====
function fermerModal() {
    document.getElementById('modalFournisseur').style.display = 'none';
}

// ===== SOUMETTRE FORMULAIRE =====
function soumettreFormulaire(event) {
    event.preventDefault();
    
    const fournisseurData = {
        nom: document.getElementById('nom').value,
        email: document.getElementById('email').value,
        telephone: document.getElementById('telephone').value,
        adresse: document.getElementById('adresse').value,
        ville: document.getElementById('ville').value,
        pays: document.getElementById('pays').value,
        statut: document.getElementById('statut').checked
    };

    if (modeEdition) {
        const id = parseInt(document.getElementById('fournisseurId').value);
        modifierFournisseur(id, fournisseurData);
        alert('Fournisseur modifié avec succès !');
    } else {
        ajouterFournisseur(fournisseurData);
        alert('Fournisseur ajouté avec succès !');
    }

    fermerModal();
    
    // Recharger les villes
    const villeFilter = document.getElementById('villeFilter');
    const villeSelectionnee = villeFilter.value; // Sauvegarder la sélection actuelle
    villeFilter.innerHTML = '<option value="">Toutes les villes</option>';
    chargerVilles();
    villeFilter.value = villeSelectionnee; // Restaurer la sélection
    
    // Rafraîchir l'affichage
    fournisseursAffiches = [...getFournisseurs()];
    fournisseursFiltres = [...fournisseursAffiches];
    afficherFournisseurs();
}

// ===== VOIR DÉTAILS =====
function voirDetails(id) {
    const fournisseurs = getFournisseurs();
    const fournisseur = fournisseurs.find(f => f.id === id);
    
    if (!fournisseur) {
        alert('Fournisseur non trouvé !');
        return;
    }

    alert(`
DÉTAILS DU FOURNISSEUR

Nom: ${fournisseur.nom}
Email: ${fournisseur.email}
Téléphone: ${fournisseur.telephone}
Adresse: ${fournisseur.adresse}
Ville: ${fournisseur.ville}
Pays: ${fournisseur.pays}
Statut: ${fournisseur.statut ? 'Actif' : 'Inactif'}
Date création: ${new Date(fournisseur.date_creation).toLocaleDateString('fr-FR')}
    `);
}

// ===== SUPPRIMER =====
function confirmerSuppression(id) {
     if (!hasPermission('orders', 'delete')) {
        alert('⛔ Accès refusé : Vous n\'avez pas la permission de supprimer des commandes.');
        return;
    }
    const fournisseurs = getFournisseurs();
    const fournisseur = fournisseurs.find(f => f.id === id);
    
    if (!fournisseur) {
        alert('Fournisseur non trouvé !');
        return;
    }

    if (confirm(`Êtes-vous sûr de vouloir supprimer le fournisseur "${fournisseur.nom}" ?`)) {
        supprimerFournisseur(id);
        alert('Fournisseur supprimé avec succès !');
        fournisseursAffiches = [...getFournisseurs()];
        fournisseursFiltres = [...fournisseursAffiches];
        afficherFournisseurs();
    }
}

// ===== EXPORT CSV =====
function exporterCSV() {
    const fournisseurs = fournisseursAffiches;
    
    if (fournisseurs.length === 0) {
        alert('Aucun fournisseur à exporter !');
        return;
    }

    let csv = 'ID,Nom,Email,Téléphone,Adresse,Ville,Pays,Statut,Date Création\n';
    
    fournisseurs.forEach(f => {
        csv += `${f.id},"${f.nom}","${f.email}","${f.telephone}","${f.adresse}","${f.ville}","${f.pays}","${f.statut ? 'Actif' : 'Inactif'}","${f.date_creation}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `fournisseurs_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    
    alert('Export CSV réussi !');
}

// Fermer modal si clic en dehors
window.onclick = function(event) {
    const modal = document.getElementById('modalFournisseur');
    if (event.target === modal) {
        fermerModal();
    }
}