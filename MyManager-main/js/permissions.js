// ===== SYSTÈME DE PERMISSIONS =====

// Définition des permissions par rôle
const PERMISSIONS = {
    super_admin: {
        users: { create: true, read: true, update: true, delete: true },
        products: { create: true, read: true, update: true, delete: true },
        categories: { create: true, read: true, update: true, delete: true },
        suppliers: { create: true, read: true, update: true, delete: true },
        warehouses: { create: true, read: true, update: true, delete: true },
        orders: { create: true, read: true, update: true, delete: true }
    },
    admin: {
        users: { create: false, read: true, update: false, delete: false },
        products: { create: true, read: true, update: true, delete: true },
        categories: { create: true, read: true, update: true, delete: true },
        suppliers: { create: true, read: true, update: true, delete: true },
        warehouses: { create: true, read: true, update: true, delete: true },
        orders: { create: true, read: true, update: true, delete: true }
    },
    manager: {
        users: { create: false, read: false, update: false, delete: false },
        products: { create: true, read: true, update: true, delete: false },
        categories: { create: false, read: true, update: false, delete: false },
        suppliers: { create: false, read: true, update: false, delete: false },
        warehouses: { create: false, read: true, update: false, delete: false },
        orders: { create: true, read: true, update: true, delete: false }
    },
    agent: {
        users: { create: false, read: false, update: false, delete: false },
        products: { create: false, read: true, update: false, delete: false },
        categories: { create: false, read: true, update: false, delete: false },
        suppliers: { create: false, read: true, update: false, delete: false },
        warehouses: { create: false, read: true, update: false, delete: false },
        orders: { create: false, read: true, update: false, delete: false }
    }
};

// Vérifier si l'utilisateur a une permission
function hasPermission(entity, action) {
    const user = getUtilisateurConnecte();
    if (!user) return false;
    
    const userPermissions = PERMISSIONS[user.role];
    if (!userPermissions) return false;
    
    return userPermissions[entity]?.[action] || false;
}

// Afficher/Masquer les boutons selon les permissions
function appliquerPermissions(entity) {
    const user = getUtilisateurConnecte();
    if (!user) return;
    
    setTimeout(() => {
        if (!hasPermission(entity, 'create')) {
            const btnsAjouter = document.querySelectorAll('.btn-primary');
            btnsAjouter.forEach(btn => {
                if (btn.textContent.includes('Ajouter') || btn.textContent.includes('Nouvelle')) {
                    btn.style.display = 'none';
                }
            });
        }
        
        const canUpdate = hasPermission(entity, 'update');
        const canDelete = hasPermission(entity, 'delete');
        
        if (!canUpdate) {
            document.querySelectorAll('.btn-warning').forEach(btn => {
                btn.style.display = 'none';
            });
        }
        
        if (!canDelete) {
            document.querySelectorAll('.btn-danger').forEach(btn => {
                btn.style.display = 'none';
            });
        }
    }, 100);
}

// Afficher le rôle de l'utilisateur dans la navbar
function afficherRoleUtilisateur() {
    const user = getUtilisateurConnecte();
    if (!user) return;
    
    setTimeout(() => {
        const usernameSpan = document.getElementById('username');
        if (usernameSpan) {
            const roleBadge = getRoleBadge(user.role);
            usernameSpan.innerHTML = `${user.nom} ${roleBadge}`;
        }
    }, 100);
}

// Badge visuel pour le rôle
function getRoleBadge(role) {
    const badges = {
        super_admin: '<span style="background: #dc3545; color: white; padding: 2px 8px; border-radius: 10px; font-size: 11px; margin-left: 5px;">SUPER ADMIN</span>',
        admin: '<span style="background: #667eea; color: white; padding: 2px 8px; border-radius: 10px; font-size: 11px; margin-left: 5px;">ADMIN</span>',
        manager: '<span style="background: #ffc107; color: #333; padding: 2px 8px; border-radius: 10px; font-size: 11px; margin-left: 5px;">MANAGER</span>',
        agent: '<span style="background: #6c757d; color: white; padding: 2px 8px; border-radius: 10px; font-size: 11px; margin-left: 5px;">AGENT</span>'
    };
    return badges[role] || '';
}