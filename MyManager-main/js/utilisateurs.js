// ===== VARIABLES GLOBALES =====
let utilisateursFiltres = [];
let utilisateursAffiches = [];
let pageActuelle = 1;
let utilisateursParPage = 10;
let modeEdition = false;

// ===== INITIALISATION =====
window.onload = async function() {
    await initialiserPage();
};

// ===== INITIALISATION PAGE =====
async function initialiserPage() {
    // Vérifier si l'utilisateur est Super Admin
    const user = getUtilisateurConnecte();
    if (!user || user.role !== 'super_admin') {
        alert('⛔ Accès refusé : Cette page est réservée aux Super Administrateurs.');
        window.location.href = 'dashboard.html';
        return;
    }

    // Charger les utilisateurs
    let users = getUtilisateurs();
    
    utilisateursFiltres = [...users];
    utilisateursAffiches = [...users];
    afficherUtilisateurs();
    
    appliquerPermissions('users');
    afficherRoleUtilisateur();
}

// ===== AFFICHER UTILISATEURS =====
function afficherUtilisateurs() {
    const tbody = document.getElementById('utilisateursTableBody');
    tbody.innerHTML = '';

    // Pagination
    const debut = (pageActuelle - 1) * utilisateursParPage;
    const fin = debut + utilisateursParPage;
    const utilisateursPage = utilisateursAffiches.slice(debut, fin);

    if (utilisateursPage.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" style="text-align: center; padding: 30px;">Aucun utilisateur trouvé</td></tr>';
        afficherPagination();
        return;
    }

    utilisateursPage.forEach(user => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${user.id}</td>
            <td><strong>${user.username}</strong></td>
            <td>${user.nom}</td>
            <td>${user.email}</td>
            <td>${getRoleBadgeTable(user.role)}</td>
            <td>
                <span class="badge ${user.statut ? 'badge-success' : 'badge-danger'}">
                    ${user.statut ? 'Actif' : 'Inactif'}
                </span>
            </td>
            <td>${new Date(user.date_creation).toLocaleDateString('fr-FR')}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-info btn-sm" onclick="voirDetails(${user.id})">👁️ Voir</button>
                    <button class="btn btn-warning btn-sm" onclick="ouvrirModalModification(${user.id})">✏️ Modifier</button>
                    <button class="btn btn-danger btn-sm" onclick="confirmerSuppression(${user.id})">🗑️ Supprimer</button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });

    afficherPagination();
}

// Badge pour le tableau
function getRoleBadgeTable(role) {
    const badges = {
        super_admin: '<span style="background: #dc3545; color: white; padding: 4px 10px; border-radius: 12px; font-size: 11px;">SUPER ADMIN</span>',
        admin: '<span style="background: #667eea; color: white; padding: 4px 10px; border-radius: 12px; font-size: 11px;">ADMIN</span>',
        manager: '<span style="background: #ffc107; color: #333; padding: 4px 10px; border-radius: 12px; font-size: 11px;">MANAGER</span>',
        agent: '<span style="background: #6c757d; color: white; padding: 4px 10px; border-radius: 12px; font-size: 11px;">AGENT</span>'
    };
    return badges[role] || role;
}

// ===== PAGINATION =====
function afficherPagination() {
    const totalPages = Math.ceil(utilisateursAffiches.length / utilisateursParPage);
    const paginationDiv = document.getElementById('pagination');
    paginationDiv.innerHTML = '';

    const btnPrev = document.createElement('button');
    btnPrev.textContent = '← Précédent';
    btnPrev.disabled = pageActuelle === 1;
    btnPrev.onclick = () => changerPage(pageActuelle - 1);
    paginationDiv.appendChild(btnPrev);

    const info = document.createElement('span');
    info.className = 'pagination-info';
    info.textContent = `Page ${pageActuelle} sur ${totalPages || 1} (${utilisateursAffiches.length} utilisateurs)`;
    paginationDiv.appendChild(info);

    const btnNext = document.createElement('button');
    btnNext.textContent = 'Suivant →';
    btnNext.disabled = pageActuelle === totalPages || totalPages === 0;
    btnNext.onclick = () => changerPage(pageActuelle + 1);
    paginationDiv.appendChild(btnNext);
}

function changerPage(nouvellePage) {
    pageActuelle = nouvellePage;
    afficherUtilisateurs();
}

// ===== FILTRES =====
function appliquerFiltres() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const roleFiltre = document.getElementById('roleFilter').value;
    const statutFiltre = document.getElementById('statutFilter').value;

    const users = getUtilisateurs();
    
    utilisateursFiltres = users.filter(u => {
        const matchSearch = u.nom.toLowerCase().includes(searchTerm) || 
                          u.username.toLowerCase().includes(searchTerm) ||
                          u.email.toLowerCase().includes(searchTerm);
        
        const matchRole = !roleFiltre || u.role === roleFiltre;
        const matchStatut = !statutFiltre || u.statut.toString() === statutFiltre;
        
        return matchSearch && matchRole && matchStatut;
    });

    utilisateursAffiches = [...utilisateursFiltres];
    pageActuelle = 1;
    afficherUtilisateurs();
}

function reinitialiserFiltres() {
    document.getElementById('searchInput').value = '';
    document.getElementById('roleFilter').value = '';
    document.getElementById('statutFilter').value = '';
    
    utilisateursAffiches = [...getUtilisateurs()];
    utilisateursFiltres = [...utilisateursAffiches];
    pageActuelle = 1;
    afficherUtilisateurs();
}

// ===== MODAL AJOUT =====
function ouvrirModalAjout() {
    if (!hasPermission('users', 'create')) {
        alert('⛔ Accès refusé : Vous n\'avez pas la permission de créer des utilisateurs.');
        return;
    }
    
    modeEdition = false;
    document.getElementById('modalTitle').textContent = 'Ajouter un utilisateur';
    document.getElementById('formUtilisateur').reset();
    document.getElementById('utilisateurId').value = '';
    document.getElementById('statut').checked = true;
    document.getElementById('password').required = true;
    document.getElementById('modalUtilisateur').style.display = 'block';
}

// ===== MODAL MODIFICATION =====
function ouvrirModalModification(id) {
    if (!hasPermission('users', 'update')) {
        alert('⛔ Accès refusé : Vous n\'avez pas la permission de modifier des utilisateurs.');
        return;
    }
    
    modeEdition = true;
    const user = getUtilisateurParId(id);
    
    if (!user) {
        alert('Utilisateur non trouvé !');
        return;
    }

    document.getElementById('modalTitle').textContent = 'Modifier l\'utilisateur';
    document.getElementById('utilisateurId').value = user.id;
    document.getElementById('username').value = user.username;
    document.getElementById('password').value = user.password;
    document.getElementById('password').required = false; // Optionnel en modification
    document.getElementById('nom').value = user.nom;
    document.getElementById('email').value = user.email;
    document.getElementById('role').value = user.role;
    document.getElementById('statut').checked = user.statut;
    
    document.getElementById('modalUtilisateur').style.display = 'block';
}

// ===== FERMER MODAL =====
function fermerModal() {
    document.getElementById('modalUtilisateur').style.display = 'none';
}

// ===== SOUMETTRE FORMULAIRE =====
function soumettreFormulaire(event) {
    event.preventDefault();
    
    const userData = {
        username: document.getElementById('username').value,
        password: document.getElementById('password').value,
        nom: document.getElementById('nom').value,
        email: document.getElementById('email').value,
        role: document.getElementById('role').value,
        statut: document.getElementById('statut').checked
    };

    let success = false;
    
    if (modeEdition) {
        const id = parseInt(document.getElementById('utilisateurId').value);
        success = modifierUtilisateur(id, userData);
        if (success) {
            alert('✅ Utilisateur modifié avec succès !');
        }
    } else {
        success = ajouterUtilisateur(userData);
        if (success) {
            alert('✅ Utilisateur ajouté avec succès !');
        }
    }

    if (success) {
        fermerModal();
        utilisateursAffiches = [...getUtilisateurs()];
        utilisateursFiltres = [...utilisateursAffiches];
        afficherUtilisateurs();
    }
}

// ===== VOIR DÉTAILS =====
function voirDetails(id) {
    const user = getUtilisateurParId(id);
    
    if (!user) {
        alert('Utilisateur non trouvé !');
        return;
    }

    alert(`
DÉTAILS DE L'UTILISATEUR

ID: ${user.id}
Username: ${user.username}
Nom: ${user.nom}
Email: ${user.email}
Rôle: ${user.role}
Statut: ${user.statut ? 'Actif' : 'Inactif'}
Date de création: ${new Date(user.date_creation).toLocaleDateString('fr-FR')}
    `);
}

// ===== SUPPRIMER =====
function confirmerSuppression(id) {
    if (!hasPermission('users', 'delete')) {
        alert('⛔ Accès refusé : Vous n\'avez pas la permission de supprimer des utilisateurs.');
        return;
    }
    
    const user = getUtilisateurParId(id);
    
    if (!user) {
        alert('Utilisateur non trouvé !');
        return;
    }

    if (confirm(`⚠️ Êtes-vous sûr de vouloir supprimer l'utilisateur "${user.nom}" (${user.username}) ?\n\nCette action est irréversible.`)) {
        const success = supprimerUtilisateur(id);
        if (success) {
            alert('✅ Utilisateur supprimé avec succès !');
            utilisateursAffiches = [...getUtilisateurs()];
            utilisateursFiltres = [...utilisateursAffiches];
            afficherUtilisateurs();
        }
    }
}

// ===== EXPORT CSV =====
function exporterCSV() {
    const users = utilisateursAffiches;
    
    if (users.length === 0) {
        alert('Aucun utilisateur à exporter !');
        return;
    }

    let csv = 'ID,Username,Nom,Email,Rôle,Statut,Date Création\n';
    
    users.forEach(u => {
        csv += `${u.id},"${u.username}","${u.nom}","${u.email}","${u.role}","${u.statut ? 'Actif' : 'Inactif'}","${u.date_creation}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `utilisateurs_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    
    alert('✅ Export CSV réussi !');
}

// Fermer modal si clic en dehors
window.onclick = function(event) {
    const modal = document.getElementById('modalUtilisateur');
    if (event.target === modal) {
        fermerModal();
    }
}