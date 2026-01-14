window.onload = function() {
    initialiserDashboard();
};

// ===== INITIALISATION DASHBOARD =====
async function initialiserDashboard() {
    // Vérifier si les données sont en LocalStorage
    let produits = getProduits();
    let categories = getCategories();
    let fournisseurs = getFournisseurs();
    let entrepots = getEntrepots();
    let commandes = getCommandes();
    let produitEntrepot = getProduitEntrepot();
    let produitFournisseur = getProduitFournisseur();

    // Si vide, charger depuis les APIs
    if (produits.length === 0 || produitEntrepot.length === 0) {
        console.log('Chargement des données...');
        await initialiserDonnees();
        produits = getProduits();
        categories = getCategories();
        fournisseurs = getFournisseurs();
        entrepots = getEntrepots();
        commandes = getCommandes();
        produitEntrepot = getProduitEntrepot();
        produitFournisseur = getProduitFournisseur();
    }

    // Mettre à jour les KPIs
   mettreAJourKPIs(produits, fournisseurs, entrepots);

    // Créer les graphiques
    creerGraphiques(produits, categories, fournisseurs, entrepots, commandes);
    
   
    afficherRoleUtilisateur();
}

// ===== MISE À JOUR DES KPIs =====
function mettreAJourKPIs(produits, fournisseurs, entrepots) {
    // Total produits
    document.getElementById('totalProduits').textContent = produits.length;

    // Produits en stock (statut actif)
    const produitsEnStock = produits.filter(p => p.statut === true).length;
    document.getElementById('produitsEnStock').textContent = produitsEnStock;

    // Alertes stock bas (prix < 100 comme exemple)
    const alertesStock = produits.filter(p => p.price < 100).length;
    document.getElementById('alertesStock').textContent = alertesStock;

    // Fournisseurs actifs
    const fournisseursActifs = fournisseurs.filter(f => f.statut === true).length;
    document.getElementById('fournisseursActifs').textContent = fournisseursActifs;

    // Total entrepôts
    document.getElementById('totalEntrepots').textContent = entrepots.length;
}

// ===== CRÉATION DES GRAPHIQUES =====
function creerGraphiques(produits, categories, fournisseurs, entrepots, commandes) {
    // 1. Pie Chart - Produits par Catégorie
    creerPieChart(produits, categories);

    // 2. Bar Chart - Stock par Entrepôt (simulé)
    creerBarChart(entrepots);

    // 3. Line Chart - Prix des produits
    creerLineChart(produits);

    // 4. Doughnut Chart - Statut des Commandes
    creerDoughnutChart(commandes);

    // 5. Horizontal Bar - Top Fournisseurs
    creerHorizontalBarChart(fournisseurs, produits);

    // 6. Radar Chart - Répartition par Catégorie
    creerRadarChart(produits, categories);
}

// ===== GRAPHIQUE 1: PIE CHART =====
function creerPieChart(produits, categories) {
    // Compter produits par catégorie
    const categoriesCount = {};
    
    produits.forEach(p => {
        const catName = p.categorieId || 'Autre';
        categoriesCount[catName] = (categoriesCount[catName] || 0) + 1;
    });

    const labels = Object.keys(categoriesCount);
    const data = Object.values(categoriesCount);

    const ctx = document.getElementById('pieChart').getContext('2d');
    new Chart(ctx, {
        type: 'pie',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: [
                    '#667eea',
                    '#764ba2',
                    '#f093fb',
                    '#4facfe',
                    '#00f2fe',
                    '#43e97b',
                    '#fa709a',
                    '#fee140',
                    '#30cfd0',
                    '#a8edea'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// ===== GRAPHIQUE 2: BAR CHART - 
function creerBarChart(entrepots) {
    const produitEntrepot = getProduitEntrepot();
    
    // Calculer le stock réel par entrepôt
    const stockParEntrepot = {};
    
    entrepots.forEach(e => {
        stockParEntrepot[e.id] = {
            nom: e.nom,
            stock: 0
        };
    });
    
    produitEntrepot.forEach(pe => {
        if (stockParEntrepot[pe.entrepot_id]) {
            stockParEntrepot[pe.entrepot_id].stock += pe.quantite;
        }
    });
    
    const labels = Object.values(stockParEntrepot).map(e => e.nom);
    const data = Object.values(stockParEntrepot).map(e => e.stock);

    const ctx = document.getElementById('barChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Stock actuel (unités)',
                data: data,
                backgroundColor: '#667eea',
                borderColor: '#764ba2',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }
                }
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            }
        }
    });
}

// ===== GRAPHIQUE 3: LINE CHART =====
function creerLineChart(produits) {
    // Top 10 produits par prix
    const top10 = produits
        .sort((a, b) => b.price - a.price)
        .slice(0, 10);

    const labels = top10.map(p => p.nom.substring(0, 15) + '...');
    const data = top10.map(p => p.price);

    const ctx = document.getElementById('lineChart').getContext('2d');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Prix (DH)',
                data: data,
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// ===== GRAPHIQUE 4: DOUGHNUT CHART =====
function creerDoughnutChart(commandes) {
    // Compter commandes par statut
    const statutsCount = {};
    
    commandes.forEach(c => {
        const statut = c.statut || 'Inconnu';
        statutsCount[statut] = (statutsCount[statut] || 0) + 1;
    });

    const labels = Object.keys(statutsCount);
    const data = Object.values(statutsCount);

    const ctx = document.getElementById('doughnutChart').getContext('2d');
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: [
                    '#ffc107',
                    '#28a745',
                    '#17a2b8',
                    '#dc3545'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

// ===== GRAPHIQUE 5: HORIZONTAL BAR =====
function creerHorizontalBarChart(fournisseurs, produits) {
    const produitFournisseur = getProduitFournisseur();
    
    // Compter le nombre de produits par fournisseur
    const produitsParFournisseur = {};
    
    fournisseurs.forEach(f => {
        produitsParFournisseur[f.id] = {
            nom: f.nom,
            count: 0
        };
    });
    
    produitFournisseur.forEach(pf => {
        if (produitsParFournisseur[pf.fournisseur_id]) {
            produitsParFournisseur[pf.fournisseur_id].count++;
        }
    });
    
    // Trier et prendre le top 5
    const sorted = Object.values(produitsParFournisseur)
        .sort((a, b) => b.count - a.count)
        .slice(0, 5);
    
    const labels = sorted.map(f => f.nom.substring(0, 25));
    const data = sorted.map(f => f.count);

    const ctx = document.getElementById('horizontalBarChart').getContext('2d');
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Nombre de produits fournis',
                data: data,
                backgroundColor: '#28a745'
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                x: {
                    beginAtZero: true,
                    ticks: {
                        precision: 0
                    }
                }
            },
            plugins: {
                legend: {
                    display: true,
                    position: 'top'
                }
            }
        }
    });
}
// ===== GRAPHIQUE 6: RADAR CHART =====
function creerRadarChart(produits, categories) {
    // Compter produits par catégorie (max 6 catégories)
    const categoriesCount = {};
    
    produits.forEach(p => {
        const catName = p.categorieId || 'Autre';
        categoriesCount[catName] = (categoriesCount[catName] || 0) + 1;
    });

    const entries = Object.entries(categoriesCount).slice(0, 6);
    const labels = entries.map(e => e[0]);
    const data = entries.map(e => e[1]);

    const ctx = document.getElementById('radarChart').getContext('2d');
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Nombre de produits',
                data: data,
                backgroundColor: 'rgba(102, 126, 234, 0.2)',
                borderColor: '#667eea',
                pointBackgroundColor: '#667eea'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}