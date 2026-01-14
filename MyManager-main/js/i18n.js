// ===== TRADUCTIONS =====
const translations = {
    fr: {
        // Navbar
        logout: 'Déconnexion',
        
        // Menu
        dashboard: 'Tableau de Bord',
        products: 'Produits',
        categories: 'Catégories',
        suppliers: 'Fournisseurs',
        warehouses: 'Entrepôts',
        orders: 'Commandes',
        users: 'Utilisateurs',
        
        // Dashboard
        dashboardTitle: 'Tableau de Bord',
        dashboardSubtitle: 'Vue d\'ensemble de votre gestion de stock',
        totalProducts: 'Total Produits',
        productsInStock: 'Produits en Stock',
        lowStockAlerts: 'Alertes Stock Bas',
        activeSuppliers: 'Fournisseurs Actifs',
        totalWarehouses: 'Entrepôts',
        productsByCategory: 'Produits par Catégorie',
        stockByWarehouse: 'Stock par Entrepôt',
        priceEvolution: 'Évolution des Prix',
        orderStatus: 'Statut des Commandes',
        topSuppliers: 'Top 5 Fournisseurs',
        categoryDistribution: 'Répartition par Catégorie',
        
        // Produits
        productsTitle: 'Gestion des Produits',
        productsSubtitle: 'Créer, modifier, supprimer et consulter les produits',
        addProduct: 'Ajouter un produit',
        exportCSV: 'Exporter CSV',
        searchPlaceholder: 'Rechercher par nom ou SKU...',
        allCategories: 'Toutes les catégories',
        sortAZ: 'Nom (A-Z)',
        sortZA: 'Nom (Z-A)',
        sortPriceAsc: 'Prix (croissant)',
        sortPriceDesc: 'Prix (décroissant)',
        reset: 'Réinitialiser',
        id: 'ID',
        image: 'Image',
        name: 'Nom',
        sku: 'SKU',
        category: 'Catégorie',
        price: 'Prix (DH)',
        alertThreshold: 'Seuil Alerte',
        status: 'Statut',
        actions: 'Actions',
        active: 'Actif',
        inactive: 'Inactif',
        view: 'Voir',
        edit: 'Modifier',
        delete: 'Supprimer',
        
        // Catégories
        categoriesTitle: 'Gestion des Catégories',
        categoriesSubtitle: 'Créer, modifier, supprimer et consulter les catégories de produits',
        addCategory: 'Ajouter une catégorie',
        slug: 'Slug',
        createdDate: 'Date de création',
        
        // Fournisseurs
        suppliersTitle: 'Gestion des Fournisseurs',
        suppliersSubtitle: 'Créer, modifier, supprimer et consulter les fournisseurs',
        addSupplier: 'Ajouter un fournisseur',
        email: 'Email',
        phone: 'Téléphone',
        city: 'Ville',
        country: 'Pays',
        allCities: 'Toutes les villes',
        allStatuses: 'Tous les statuts',
        
        // Entrepôts
        warehousesTitle: 'Gestion des Entrepôts',
        warehousesSubtitle: 'Créer, modifier, supprimer et consulter les entrepôts',
        addWarehouse: 'Ajouter un entrepôt',
        address: 'Adresse',
        maxCapacity: 'Capacité Max',
        
        // Commandes
        ordersTitle: 'Gestion des Commandes d\'Achat',
        ordersSubtitle: 'Créer, modifier, supprimer et consulter les commandes',
        newOrder: 'Nouvelle commande',
        orderNumber: 'N° Commande',
        supplier: 'Fournisseur',
        orderDate: 'Date Commande',
        deliveryDate: 'Date Livraison',
        total: 'Total (DH)',
        
        // Utilisateurs
        usersTitle: 'Gestion des Utilisateurs',
        usersSubtitle: 'Créer, modifier et gérer les comptes utilisateurs',
        addUser: 'Ajouter un utilisateur',
        username: 'Nom d\'utilisateur',
        password: 'Mot de passe',
        fullName: 'Nom complet',
        role: 'Rôle',
        allRoles: 'Tous les rôles',
        
        // Modals
        cancel: 'Annuler',
        save: 'Enregistrer',
        
        // Messages
        noResults: 'Aucun résultat trouvé',
        confirmLogout: 'Êtes-vous sûr de vouloir vous déconnecter ?'
    },
    
    en: {
        // Navbar
        logout: 'Logout',
        
        // Menu
        dashboard: 'Dashboard',
        products: 'Products',
        categories: 'Categories',
        suppliers: 'Suppliers',
        warehouses: 'Warehouses',
        orders: 'Orders',
        users: 'Users',
        
        // Dashboard
        dashboardTitle: 'Dashboard',
        dashboardSubtitle: 'Overview of your inventory management',
        totalProducts: 'Total Products',
        productsInStock: 'Products in Stock',
        lowStockAlerts: 'Low Stock Alerts',
        activeSuppliers: 'Active Suppliers',
        totalWarehouses: 'Warehouses',
        productsByCategory: 'Products by Category',
        stockByWarehouse: 'Stock by Warehouse',
        priceEvolution: 'Price Evolution',
        orderStatus: 'Order Status',
        topSuppliers: 'Top 5 Suppliers',
        categoryDistribution: 'Category Distribution',
        
        // Products
        productsTitle: 'Product Management',
        productsSubtitle: 'Create, update, delete and view products',
        addProduct: 'Add Product',
        exportCSV: 'Export CSV',
        searchPlaceholder: 'Search by name or SKU...',
        allCategories: 'All Categories',
        sortAZ: 'Name (A-Z)',
        sortZA: 'Name (Z-A)',
        sortPriceAsc: 'Price (ascending)',
        sortPriceDesc: 'Price (descending)',
        reset: 'Reset',
        id: 'ID',
        image: 'Image',
        name: 'Name',
        sku: 'SKU',
        category: 'Category',
        price: 'Price (DH)',
        alertThreshold: 'Alert Threshold',
        status: 'Status',
        actions: 'Actions',
        active: 'Active',
        inactive: 'Inactive',
        view: 'View',
        edit: 'Edit',
        delete: 'Delete',
        
        // Categories
        categoriesTitle: 'Category Management',
        categoriesSubtitle: 'Create, update, delete and view product categories',
        addCategory: 'Add Category',
        slug: 'Slug',
        createdDate: 'Created Date',
        
        // Suppliers
        suppliersTitle: 'Supplier Management',
        suppliersSubtitle: 'Create, update, delete and view suppliers',
        addSupplier: 'Add Supplier',
        email: 'Email',
        phone: 'Phone',
        city: 'City',
        country: 'Country',
        allCities: 'All Cities',
        allStatuses: 'All Statuses',
        
        // Warehouses
        warehousesTitle: 'Warehouse Management',
        warehousesSubtitle: 'Create, update, delete and view warehouses',
        addWarehouse: 'Add Warehouse',
        address: 'Address',
        maxCapacity: 'Max Capacity',
        
        // Orders
        ordersTitle: 'Purchase Order Management',
        ordersSubtitle: 'Create, update, delete and view orders',
        newOrder: 'New Order',
        orderNumber: 'Order #',
        supplier: 'Supplier',
        orderDate: 'Order Date',
        deliveryDate: 'Delivery Date',
        total: 'Total (DH)',
        
        // Users
        usersTitle: 'User Management',
        usersSubtitle: 'Create, edit and manage user accounts',
        addUser: 'Add User',
        username: 'Username',
        password: 'Password',
        fullName: 'Full Name',
        role: 'Role',
        allRoles: 'All Roles',
        
        // Modals
        cancel: 'Cancel',
        save: 'Save',
        
        // Messages
        noResults: 'No results found',
        confirmLogout: 'Are you sure you want to logout?'
    },
    
    ar: {
        // Navbar
        logout: 'تسجيل الخروج',
        
        // Menu
        dashboard: 'لوحة التحكم',
        products: 'المنتجات',
        categories: 'الفئات',
        suppliers: 'الموردون',
        warehouses: 'المستودعات',
        orders: 'الطلبات',
        users: 'المستخدمون',
        
        // Dashboard
        dashboardTitle: 'لوحة التحكم',
        dashboardSubtitle: 'نظرة عامة على إدارة المخزون',
        totalProducts: 'إجمالي المنتجات',
        productsInStock: 'المنتجات في المخزون',
        lowStockAlerts: 'تنبيهات المخزون المنخفض',
        activeSuppliers: 'الموردون النشطون',
        totalWarehouses: 'المستودعات',
        productsByCategory: 'المنتجات حسب الفئة',
        stockByWarehouse: 'المخزون حسب المستودع',
        priceEvolution: 'تطور الأسعار',
        orderStatus: 'حالة الطلبات',
        topSuppliers: 'أفضل 5 موردين',
        categoryDistribution: 'التوزيع حسب الفئة',
        
        // Products
        productsTitle: 'إدارة المنتجات',
        productsSubtitle: 'إنشاء وتعديل وحذف واستعراض المنتجات',
        addProduct: 'إضافة منتج',
        exportCSV: 'تصدير CSV',
        searchPlaceholder: 'البحث بالاسم أو SKU...',
        allCategories: 'كل الفئات',
        sortAZ: 'الاسم (أ-ي)',
        sortZA: 'الاسم (ي-أ)',
        sortPriceAsc: 'السعر (تصاعدي)',
        sortPriceDesc: 'السعر (تنازلي)',
        reset: 'إعادة تعيين',
        id: 'المعرف',
        image: 'الصورة',
        name: 'الاسم',
        sku: 'SKU',
        category: 'الفئة',
        price: 'السعر (درهم)',
        alertThreshold: 'عتبة التنبيه',
        status: 'الحالة',
        actions: 'الإجراءات',
        active: 'نشط',
        inactive: 'غير نشط',
        view: 'عرض',
        edit: 'تعديل',
        delete: 'حذف',
        
        // Categories
        categoriesTitle: 'إدارة الفئات',
        categoriesSubtitle: 'إنشاء وتعديل وحذف واستعراض فئات المنتجات',
        addCategory: 'إضافة فئة',
        slug: 'المعرف النصي',
        createdDate: 'تاريخ الإنشاء',
        
        // Suppliers
        suppliersTitle: 'إدارة الموردين',
        suppliersSubtitle: 'إنشاء وتعديل وحذف واستعراض الموردين',
        addSupplier: 'إضافة مورد',
        email: 'البريد الإلكتروني',
        phone: 'الهاتف',
        city: 'المدينة',
        country: 'البلد',
        allCities: 'كل المدن',
        allStatuses: 'كل الحالات',
        
        // Warehouses
        warehousesTitle: 'إدارة المستودعات',
        warehousesSubtitle: 'إنشاء وتعديل وحذف واستعراض المستودعات',
        addWarehouse: 'إضافة مستودع',
        address: 'العنوان',
        maxCapacity: 'السعة القصوى',
        
        // Orders
        ordersTitle: 'إدارة طلبات الشراء',
        ordersSubtitle: 'إنشاء وتعديل وحذف واستعراض الطلبات',
        newOrder: 'طلب جديد',
        orderNumber: 'رقم الطلب',
        supplier: 'المورد',
        orderDate: 'تاريخ الطلب',
        deliveryDate: 'تاريخ التسليم',
        total: 'الإجمالي (درهم)',
        
        // Users
        usersTitle: 'إدارة المستخدمين',
        usersSubtitle: 'إنشاء وتعديل وإدارة حسابات المستخدمين',
        addUser: 'إضافة مستخدم',
        username: 'اسم المستخدم',
        password: 'كلمة المرور',
        fullName: 'الاسم الكامل',
        role: 'الدور',
        allRoles: 'كل الأدوار',
        
        // Modals
        cancel: 'إلغاء',
        save: 'حفظ',
        
        // Messages
        noResults: 'لا توجد نتائج',
        confirmLogout: 'هل أنت متأكد من تسجيل الخروج؟'
    }
};

// ===== LANGUE ACTUELLE =====
let currentLanguage = localStorage.getItem('language') || 'fr';

// ===== FONCTION DE TRADUCTION =====
function t(key) {
    return translations[currentLanguage][key] || key;
}

// ===== CHANGER LA LANGUE =====
function changeLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    
    // Appliquer la direction RTL pour l'arabe
    if (lang === 'ar') {
        document.documentElement.setAttribute('dir', 'rtl');
        document.documentElement.setAttribute('lang', 'ar');
    } else {
        document.documentElement.setAttribute('dir', 'ltr');
        document.documentElement.setAttribute('lang', lang);
    }
    
    // Recharger la page pour appliquer les traductions
    location.reload();
}

// ===== INITIALISER LA LANGUE AU CHARGEMENT =====
function initLanguage() {
    const lang = localStorage.getItem('language') || 'fr';
    if (lang === 'ar') {
        document.documentElement.setAttribute('dir', 'rtl');
        document.documentElement.setAttribute('lang', 'ar');
    }
}

// ===== TRADUIRE TOUS LES ÉLÉMENTS =====
function translatePage() {
    // Traduire tous les éléments avec data-i18n
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const translation = t(key);
        
        // Si c'est un placeholder
        if (element.hasAttribute('placeholder')) {
            element.placeholder = translation;
        } 
        // Si c'est un input/button value
        else if (element.tagName === 'INPUT' || element.tagName === 'BUTTON') {
            element.value = translation;
        }
        // Sinon, c'est du texte
        else {
            element.textContent = translation;
        }
    });
}

// Appeler au chargement
initLanguage();