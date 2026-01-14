// ===== GÉNÉRER LA NAVBAR =====
// ===== GÉNÉRER LA NAVBAR =====
function genererNavbar() {
    const username = localStorage.getItem('username') || 'Admin';
    const currentLang = localStorage.getItem('language') || 'fr';
    
    const langNames = {
        fr: '🇫🇷 Français',
        en: '🇬🇧 English',
        ar: '🇲🇦 العربية'
    };
    
    return `
        <nav class="navbar">
            <div class="navbar-brand">
                <h1>📦 MyManager</h1>
            </div>
            <div class="navbar-menu">
                <div class="language-dropdown" style="margin-right: 20px;">
                    <button class="language-btn" onclick="toggleLanguageMenu()">
                        ${langNames[currentLang]} ▼
                    </button>
                    <div class="language-menu" id="languageMenu" style="display: none;">
                        <a href="#" onclick="changeLanguage('fr'); return false;">🇫🇷 Français</a>
                        <a href="#" onclick="changeLanguage('en'); return false;">🇬🇧 English</a>
                        <a href="#" onclick="changeLanguage('ar'); return false;">🇲🇦 العربية</a>
                    </div>
                </div>
                <div class="navbar-user">
                    <span id="username">${username}</span>
                    <button class="btn-logout" onclick="logout()">${t('logout')}</button>
                </div>
            </div>
        </nav>
    `;
}

// ===== TOGGLE MENU LANGUE =====
function toggleLanguageMenu() {
    const menu = document.getElementById('languageMenu');
    menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
}

// Fermer le menu si on clique ailleurs
document.addEventListener('click', function(event) {
    const languageDropdown = document.querySelector('.language-dropdown');
    const languageMenu = document.getElementById('languageMenu');
    
    if (languageDropdown && languageMenu && !languageDropdown.contains(event.target)) {
        languageMenu.style.display = 'none';
    }
});

// ===== GÉNÉRER LA SIDEBAR =====
// ===== GÉNÉRER LA SIDEBAR =====
// ===== GÉNÉRER LA SIDEBAR =====
function genererSidebar(pageActive) {
    const user = getUtilisateurConnecte();
    
    const menuItems = [
        { page: 'dashboard', icon: '📊', labelKey: 'dashboard', roles: ['super_admin', 'admin', 'manager', 'agent'] },
        { page: 'produits', icon: '📦', labelKey: 'products', roles: ['super_admin', 'admin', 'manager', 'agent'] },
        { page: 'categories', icon: '🏷️', labelKey: 'categories', roles: ['super_admin', 'admin', 'manager', 'agent'] },
        { page: 'fournisseurs', icon: '🏢', labelKey: 'suppliers', roles: ['super_admin', 'admin', 'manager', 'agent'] },
        { page: 'entrepots', icon: '🏭', labelKey: 'warehouses', roles: ['super_admin', 'admin', 'manager', 'agent'] },
        { page: 'commandes', icon: '🛒', labelKey: 'orders', roles: ['super_admin', 'admin', 'manager', 'agent'] },
        { page: 'utilisateurs', icon: '👥', labelKey: 'users', roles: ['super_admin'] }
    ];
    
    // Filtrer les items selon le rôle de l'utilisateur
    const menuItemsFiltres = menuItems.filter(item => 
        !user || item.roles.includes(user.role)
    );
    
    const menuHTML = menuItemsFiltres.map(item => `
        <li class="menu-item ${item.page === pageActive ? 'active' : ''}">
            <a href="${item.page}.html">
                <span>${item.icon}</span> <span data-i18n="${item.labelKey}">${t(item.labelKey)}</span>
            </a>
        </li>
    `).join('');
    
    return `
        <aside class="sidebar">
            <ul class="menu">
                ${menuHTML}
            </ul>
        </aside>
    `;
}

// ===== INITIALISER LE LAYOUT =====

// ===== INITIALISER LE LAYOUT =====
function initialiserLayout(pageActive) {
    // Vérifier l'authentification
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const username = localStorage.getItem('username');
    
    if (isLoggedIn !== 'true' || !username) {
        window.location.href = 'login.html';
        return false;
    }

    // Injecter la navbar
    const navbarPlaceholder = document.getElementById('navbar-placeholder');
    if (navbarPlaceholder) {
        navbarPlaceholder.innerHTML = genererNavbar(username);
    }

    // Injecter la sidebar
    const sidebarPlaceholder = document.getElementById('sidebar-placeholder');
    if (sidebarPlaceholder) {
        sidebarPlaceholder.innerHTML = genererSidebar(pageActive);
    }

    // ATTENDRE QUE LE DOM SOIT COMPLÈTEMENT MIS À JOUR
    setTimeout(() => {
        if (typeof translatePage === 'function') {
            translatePage();
        }
    }, 100);
    
    return true;
}

// ===== FONCTION LOGOUT GLOBALE =====
function logout() {
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('username');
        window.location.href = 'login.html';
    }
}