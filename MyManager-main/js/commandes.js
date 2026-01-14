// ===== VARIABLES GLOBALES =====
let commandesFiltrees = [];
let commandesAffichees = [];
let pageActuelle = 1;
let commandesParPage = 10;
let modeEdition = false;
let lignesProduits = [];
let compteurLignes = 0;

// ===== INITIALISATION =====
window.onload = async function() {
    await initialiserPage();
};

// ===== INITIALISATION PAGE =====
async function initialiserPage() {
    let commandes = getCommandes();
    if (commandes.length === 0) {
        await initialiserDonnees();
        commandes = getCommandes();
    }

    chargerFournisseurs();
    commandesFiltrees = [...commandes];
    commandesAffichees = [...commandes];
    afficherCommandes();
    
    // AJOUTER :
    appliquerPermissions('orders');
    afficherRoleUtilisateur();
}

// LE RESTE DU FICHIER RESTE IDENTIQUE
// (supprimez l'ancienne fonction window.onload et logout)

// ===== CHARGER FOURNISSEURS =====
function chargerFournisseurs() {
    const fournisseurs = getFournisseurs();
    
    const fournisseurFilter = document.getElementById('fournisseurFilter');
    const fournisseurSelect = document.getElementById('fournisseur_id');
    
    // Vérifier que les éléments existent
    if (!fournisseurFilter || !fournisseurSelect) {
        console.warn('Éléments de fournisseurs non trouvés sur cette page');
        return;
    }
    
    // Filtre
    fournisseurFilter.innerHTML = '<option value="">Tous les fournisseurs</option>';
    fournisseurs.forEach(f => {
        const option = document.createElement('option');
        option.value = f.id;
        option.textContent = f.nom;
        fournisseurFilter.appendChild(option);
    });

    // Select du formulaire
    fournisseurSelect.innerHTML = '<option value="">Sélectionner...</option>';
    fournisseurs.forEach(f => {
        const option = document.createElement('option');
        option.value = f.id;
        option.textContent = f.nom;
        fournisseurSelect.appendChild(option);
    });
}

// ===== AFFICHER COMMANDES =====
function afficherCommandes() {
    const tbody = document.getElementById('commandesTableBody');
    tbody.innerHTML = '';

    const debut = (pageActuelle - 1) * commandesParPage;
    const fin = debut + commandesParPage;
    const commandesPage = commandesAffichees.slice(debut, fin);

    if (commandesPage.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 30px;">Aucune commande trouvée</td></tr>';
        afficherPagination();
        return;
    }

    const fournisseurs = getFournisseurs();

    commandesPage.forEach(commande => {
        const fournisseur = fournisseurs.find(f => f.id == commande.fournisseur_id);
        const fournisseurNom = fournisseur ? fournisseur.nom : 'N/A';
        
        const dateCommande = new Date(commande.date_commande).toLocaleDateString('fr-FR');
        const dateLivraison = new Date(commande.date_livraison_prevue).toLocaleDateString('fr-FR');

        let badgeClass = 'badge-secondary';
        if (commande.statut === 'En attente') badgeClass = 'badge-warning';
        if (commande.statut === 'Validée') badgeClass = 'badge-info';
        if (commande.statut === 'Livrée') badgeClass = 'badge-success';
        if (commande.statut === 'Annulée') badgeClass = 'badge-danger';

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${commande.numero_commande}</strong></td>
            <td>${fournisseurNom}</td>
            <td>${dateCommande}</td>
            <td>${dateLivraison}</td>
            <td><strong>${commande.total_commande.toFixed(2)}</strong></td>
            <td>
                <span class="badge ${badgeClass}">
                    ${commande.statut}
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-info btn-sm" onclick="voirDetails('${commande.id}')">👁️ Voir</button>
                    <button class="btn btn-warning btn-sm" onclick="ouvrirModalModification('${commande.id}')">✏️ Modifier</button>
                    <button class="btn btn-danger btn-sm" onclick="confirmerSuppression('${commande.id}')">🗑️ Supprimer</button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });

    afficherPagination();
}

// ===== PAGINATION =====
function afficherPagination() {
    const totalPages = Math.ceil(commandesAffichees.length / commandesParPage);
    const paginationDiv = document.getElementById('pagination');
    paginationDiv.innerHTML = '';

    const btnPrev = document.createElement('button');
    btnPrev.textContent = '← Précédent';
    btnPrev.disabled = pageActuelle === 1;
    btnPrev.onclick = () => changerPage(pageActuelle - 1);
    paginationDiv.appendChild(btnPrev);

    const info = document.createElement('span');
    info.className = 'pagination-info';
    info.textContent = `Page ${pageActuelle} sur ${totalPages || 1} (${commandesAffichees.length} commandes)`;
    paginationDiv.appendChild(info);

    const btnNext = document.createElement('button');
    btnNext.textContent = 'Suivant →';
    btnNext.disabled = pageActuelle === totalPages || totalPages === 0;
    btnNext.onclick = () => changerPage(pageActuelle + 1);
    paginationDiv.appendChild(btnNext);
}

function changerPage(nouvellePage) {
    pageActuelle = nouvellePage;
    afficherCommandes();
}

// ===== FILTRES =====
function appliquerFiltres() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const fournisseurSelectionne = document.getElementById('fournisseurFilter').value;
    const statutSelectionne = document.getElementById('statutFilter').value;

    const commandes = getCommandes();
    
    commandesFiltrees = commandes.filter(c => {
        const matchSearch = c.numero_commande.toLowerCase().includes(searchTerm);
        const matchFournisseur = !fournisseurSelectionne || c.fournisseur_id == fournisseurSelectionne;
        const matchStatut = !statutSelectionne || c.statut === statutSelectionne;
        
        return matchSearch && matchFournisseur && matchStatut;
    });

    commandesAffichees = [...commandesFiltrees];
    appliquerTri();
    pageActuelle = 1;
    afficherCommandes();
}

// ===== TRI =====
function appliquerTri() {
    const triSelect = document.getElementById('triSelect').value;
    
    switch(triSelect) {
        case 'date-asc':
            commandesAffichees.sort((a, b) => new Date(a.date_commande) - new Date(b.date_commande));
            break;
        case 'date-desc':
            commandesAffichees.sort((a, b) => new Date(b.date_commande) - new Date(a.date_commande));
            break;
        case 'total-asc':
            commandesAffichees.sort((a, b) => a.total_commande - b.total_commande);
            break;
        case 'total-desc':
            commandesAffichees.sort((a, b) => b.total_commande - a.total_commande);
            break;
    }
    
    afficherCommandes();
}

function reinitialiserFiltres() {
    document.getElementById('searchInput').value = '';
    document.getElementById('fournisseurFilter').value = '';
    document.getElementById('statutFilter').value = '';
    document.getElementById('triSelect').value = 'date-desc';
    
    commandesAffichees = [...getCommandes()];
    commandesFiltrees = [...commandesAffichees];
    pageActuelle = 1;
    afficherCommandes();
}

// ===== MODAL AJOUT =====
function ouvrirModalAjout() {
    if (!hasPermission('orders', 'create')) {
        alert('⛔ Accès refusé : Vous n\'avez pas la permission de créer des commandes.');
        return;
    }
    modeEdition = false;
    document.getElementById('modalTitle').textContent = 'Nouvelle commande';
    document.getElementById('formCommande').reset();
    document.getElementById('commandeId').value = '';
    
    // Réinitialiser les lignes de produits
    lignesProduits = [];
    compteurLignes = 0;
    document.getElementById('lignesCommande').innerHTML = '';
    
    // Ajouter une première ligne vide
    ajouterLigneProduit();
    
    document.getElementById('modalCommande').style.display = 'block';
}

// ===== AJOUTER LIGNE PRODUIT =====
function ajouterLigneProduit(produitId = '', quantite = 1, prixUnitaire = 0) {
    const produits = getProduits();
    const ligneId = compteurLignes++;
    
    const ligneDiv = document.createElement('div');
    ligneDiv.className = 'form-row';
    ligneDiv.id = `ligne-${ligneId}`;
    ligneDiv.style.marginBottom = '15px';
    ligneDiv.style.padding = '15px';
    ligneDiv.style.background = '#f8f9fa';
    ligneDiv.style.borderRadius = '5px';
    
    ligneDiv.innerHTML = `
        <div class="form-group" style="flex: 2;">
            <label>Produit</label>
            <select class="produit-select" data-ligne="${ligneId}" onchange="calculerTotal()">
                <option value="">Sélectionner...</option>
                ${produits.map(p => `<option value="${p.id}" data-prix="${p.price}" ${p.id == produitId ? 'selected' : ''}>${p.nom} (${p.price} DH)</option>`).join('')}
            </select>
        </div>
        <div class="form-group">
            <label>Quantité</label>
            <input type="number" class="quantite-input" data-ligne="${ligneId}" value="${quantite}" min="1" onchange="calculerTotal()">
        </div>
        <div class="form-group">
            <label>Prix unitaire</label>
            <input type="number" class="prix-input" data-ligne="${ligneId}" value="${prixUnitaire}" step="0.01" readonly>
        </div>
        <div class="form-group" style="flex: 0 0 auto;">
            <label>&nbsp;</label>
            <button type="button" class="btn btn-danger btn-sm" onclick="supprimerLigne(${ligneId})">🗑️</button>
        </div>
    `;
    
    document.getElementById('lignesCommande').appendChild(ligneDiv);
    
    // Si un produit est sélectionné, mettre à jour le prix
    if (produitId) {
        const produit = produits.find(p => p.id == produitId);
        if (produit) {
            ligneDiv.querySelector('.prix-input').value = produit.price;
        }
    }
    
    calculerTotal();
}

// ===== SUPPRIMER LIGNE =====
function supprimerLigne(ligneId) {
    const ligne = document.getElementById(`ligne-${ligneId}`);
    if (ligne) {
        ligne.remove();
        calculerTotal();
    }
}

// ===== CALCULER TOTAL =====
function calculerTotal() {
    let total = 0;
    
    const lignes = document.querySelectorAll('#lignesCommande > div');
    lignes.forEach(ligne => {
        const produitSelect = ligne.querySelector('.produit-select');
        const quantiteInput = ligne.querySelector('.quantite-input');
        const prixInput = ligne.querySelector('.prix-input');
        
        if (produitSelect && produitSelect.value) {
            const selectedOption = produitSelect.options[produitSelect.selectedIndex];
            const prix = parseFloat(selectedOption.dataset.prix || 0);
            const quantite = parseInt(quantiteInput.value || 0);
            
            prixInput.value = prix.toFixed(2);
            total += prix * quantite;
        }
    });
    
    document.getElementById('totalCommande').textContent = total.toFixed(2);
}

// ===== MODAL MODIFICATION =====
function ouvrirModalModification(id) {
     if (!hasPermission('orders', 'update')) {
        alert('⛔ Accès refusé : Vous n\'avez pas la permission de modifier des commandes.');
        return;
    }
    modeEdition = true;
    const commande = getCommandeParId(id);
    
    if (!commande) {
        alert('Commande non trouvée !');
        return;
    }

    document.getElementById('modalTitle').textContent = 'Modifier la commande';
    document.getElementById('commandeId').value = commande.id;
    document.getElementById('fournisseur_id').value = commande.fournisseur_id;
    
    // Formater la date pour l'input date
    const dateLivraison = commande.date_livraison_prevue.split('T')[0];
    document.getElementById('date_livraison_prevue').value = dateLivraison;
    document.getElementById('statut').value = commande.statut;
    
    // Charger les lignes de commande
    lignesProduits = [];
    compteurLignes = 0;
    document.getElementById('lignesCommande').innerHTML = '';
    
    const lignesCommande = getLigneCommande().filter(lc => lc.commande_id === id);
    
    if (lignesCommande.length > 0) {
        lignesCommande.forEach(lc => {
            ajouterLigneProduit(lc.produit_id, lc.quantite, lc.prix_unitaire);
        });
    } else {
        ajouterLigneProduit();
    }
    
    calculerTotal();
    document.getElementById('modalCommande').style.display = 'block';
}

// ===== FERMER MODAL =====
function fermerModal() {
    document.getElementById('modalCommande').style.display = 'none';
}

// ===== SOUMETTRE FORMULAIRE =====
function soumettreFormulaire(event) {
    event.preventDefault();
    
    // Récupérer les lignes de produits
    const lignes = [];
    const lignesDivs = document.querySelectorAll('#lignesCommande > div');
    
    lignesDivs.forEach(ligne => {
        const produitSelect = ligne.querySelector('.produit-select');
        const quantiteInput = ligne.querySelector('.quantite-input');
        const prixInput = ligne.querySelector('.prix-input');
        
        if (produitSelect && produitSelect.value) {
            lignes.push({
                produit_id: parseInt(produitSelect.value),
                quantite: parseInt(quantiteInput.value),
                prix_unitaire: parseFloat(prixInput.value)
            });
        }
    });
    
    if (lignes.length === 0) {
        alert('Veuillez ajouter au moins un produit à la commande !');
        return;
    }
    
    const total = parseFloat(document.getElementById('totalCommande').textContent);
    
    const commandeData = {
        fournisseur_id: parseInt(document.getElementById('fournisseur_id').value),
        date_livraison_prevue: document.getElementById('date_livraison_prevue').value + 'T00:00:00Z',
        total_commande: total,
        statut: document.getElementById('statut').value
    };

    if (modeEdition) {
        const id = document.getElementById('commandeId').value;
        modifierCommande(id, commandeData);
        
        // Mettre à jour les lignes de commande
        const toutesLignes = getLigneCommande();
        const autresLignes = toutesLignes.filter(lc => lc.commande_id !== id);
        const nouvellesLignes = lignes.map(l => ({
            ...l,
            commande_id: id,
            sous_total: l.quantite * l.prix_unitaire
        }));
        
        sauvegarderLigneCommande([...autresLignes, ...nouvellesLignes]);
        
        alert('Commande modifiée avec succès !');
    } else {
        const nouvelleCommande = ajouterCommande(commandeData);
        
        // Ajouter les lignes de commande
        const toutesLignes = getLigneCommande();
        const nouvellesLignes = lignes.map(l => ({
            ...l,
            commande_id: nouvelleCommande.id,
            sous_total: l.quantite * l.prix_unitaire
        }));
        
        sauvegarderLigneCommande([...toutesLignes, ...nouvellesLignes]);
        
        alert('Commande ajoutée avec succès !');
    }

    fermerModal();
    commandesAffichees = [...getCommandes()];
    commandesFiltrees = [...commandesAffichees];
    afficherCommandes();
}

// ===== VOIR DÉTAILS =====
function voirDetails(id) {
    const commande = getCommandeParId(id);
    
    if (!commande) {
        alert('Commande non trouvée !');
        return;
    }

    const fournisseurs = getFournisseurs();
    const fournisseur = fournisseurs.find(f => f.id == commande.fournisseur_id);
    const fournisseurNom = fournisseur ? fournisseur.nom : 'N/A';
    
    const lignesCommande = getLigneCommande().filter(lc => lc.commande_id === id);
    const produits = getProduits();
    
    let detailsProduits = '';
    lignesCommande.forEach(lc => {
        const produit = produits.find(p => p.id == lc.produit_id);
        const produitNom = produit ? produit.nom : 'Produit inconnu';
        detailsProduits += `\n  - ${produitNom} x ${lc.quantite} à ${lc.prix_unitaire} DH = ${lc.sous_total.toFixed(2)} DH`;
    });

    alert(`
DÉTAILS DE LA COMMANDE

N° Commande: ${commande.numero_commande}
Fournisseur: ${fournisseurNom}
Date commande: ${new Date(commande.date_commande).toLocaleDateString('fr-FR')}
Date livraison prévue: ${new Date(commande.date_livraison_prevue).toLocaleDateString('fr-FR')}
Statut: ${commande.statut}

PRODUITS COMMANDÉS:${detailsProduits}

TOTAL: ${commande.total_commande.toFixed(2)} DH
    `);
}

// ===== SUPPRIMER =====
function confirmerSuppression(id) {
     if (!hasPermission('orders', 'delete')) {
        alert('⛔ Accès refusé : Vous n\'avez pas la permission de supprimer des commandes.');
        return;
    }
    const commande = getCommandeParId(id);
    
    if (!commande) {
        alert('Commande non trouvée !');
        return;
    }

    if (confirm(`Êtes-vous sûr de vouloir supprimer la commande "${commande.numero_commande}" ?`)) {
        // Supprimer les lignes de commande associées
        const toutesLignes = getLigneCommande();
        const lignesRestantes = toutesLignes.filter(lc => lc.commande_id !== id);
        sauvegarderLigneCommande(lignesRestantes);
        
        // Supprimer la commande
        supprimerCommande(id);
        
        alert('Commande supprimée avec succès !');
        commandesAffichees = [...getCommandes()];
        commandesFiltrees = [...commandesAffichees];
        afficherCommandes();
    }
}

// ===== EXPORT CSV =====
function exporterCSV() {
    const commandes = commandesAffichees;
    
    if (commandes.length === 0) {
        alert('Aucune commande à exporter !');
        return;
    }

    const fournisseurs = getFournisseurs();
    let csv = 'N° Commande,Fournisseur,Date Commande,Date Livraison,Total,Statut\n';
    
    commandes.forEach(c => {
        const fournisseur = fournisseurs.find(f => f.id == c.fournisseur_id);
        const fournisseurNom = fournisseur ? fournisseur.nom : 'N/A';
        csv += `"${c.numero_commande}","${fournisseurNom}","${c.date_commande}","${c.date_livraison_prevue}",${c.total_commande},"${c.statut}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `commandes_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    
    alert('Export CSV réussi !');
}

// Fermer modal si clic en dehors
window.onclick = function(event) {
    const modal = document.getElementById('modalCommande');
    if (event.target === modal) {
        fermerModal();
    }
}