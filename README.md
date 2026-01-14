# MyManager

**Gestionnaire local frontend** ✅

MyManager est une petite application front-end statique pour gérer produits, entrepôts, commandes, fournisseurs et utilisateurs via fichiers JSON locaux. Le projet est conçu pour être simple, facilement modifiable et déployable en ouvrant `index.html` dans un navigateur ou via un serveur statique.

---

## 🚀 Fonctionnalités principales

- Affichage et gestion (CRUD) des produits, commandes, entrepôts, fournisseurs et utilisateurs
- Données stockées localement dans `data/*.json`
- Interface traduisible via `js/i18n.js`
- Scripts JS organisés par domaine (`js/*.js`)

---

## 📁 Structure du projet

- `index.html` – Page d'accueil
- `pages/` – Pages du site (dashboard, produits, commandes, etc.)
- `css/` – Feuilles de style (`crud.css`, `dashboard.css`)
- `js/` – Logique front-end et API simulée
- `data/` – Fichiers JSON utilisés comme backend local

---

## ⚙️ Installation et exécution

Aucune installation lourde requise — c'est un site statique.

- Option simple : ouvrez `index.html` dans votre navigateur.
- Option serveur local (recommandé pour tester fetch/ajax) :

  - Avec Live Server (VS Code) : installez l'extension et cliquez sur "Go Live".
  - Ou via Node (install `serve`) :

    ```bash
    npx serve .
    ```

  - Ou via Python :

    ```bash
    python -m http.server 8000
    ```

Ensuite, ouvrez `http://localhost:3000` (ou `:8000`) dans votre navigateur.

---

## 🎨 Modifier le style CSS (raccourci rapide)

Pour changer le look :

1. Ouvrez les fichiers dans `css/` (`crud.css`, `dashboard.css`).
2. Utilisez les outils de développement du navigateur (Inspect) pour repérer la classe à modifier.
3. Modifiez les couleurs, polices ou marges, sauvegardez et rechargez la page (ou utilisez Live Server pour rechargement automatique).

Astuce : ajoutez des variables CSS globales pour gérer rapidement les couleurs :

```css
:root {
  --primary-color: #007bff;
  --accent-color: #28a745;
}

.btn-primary {
  background-color: var(--primary-color);
}
```

Remplacez les couleurs existantes par `var(--primary-color)` pour un changement global facile.

---

## 🧩 Données et configuration

- Les données sont dans `data/` au format JSON (ex. `produit_entrepot.json`, `commandes.json`).
- Si vous voulez remplacer par un backend réel, remplacez `js/api.js` par des appels vers votre API REST.

---

## ✍️ Contribuer

- Fork, modifiez et ouvrez une Pull Request.
- Pour des changements UI/UX, fournissez des captures d'écran et une courte description.

---

## ✅ Tests et vérification rapide

- Test manuel en naviguant vers chaque page dans `pages/`.
- Vérifiez la console du navigateur pour les erreurs JS si quelque chose ne s'affiche pas.

---

## 📄 Licence

Ajoutez ici la licence que vous souhaitez (ex : MIT). Si vous ne savez pas encore, écrivez une `LICENSE` plus tard.

---

## ✉️ Contact

Pour des questions ou demandes de fonctionnalités, ajoutez un issue ou contactez l'auteur du projet.

---

Bonne personnalisation ! 💡
