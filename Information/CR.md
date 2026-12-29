# Travail à réaliser
## Contexte
Il s’agit d’un prototype frontend pur dont les données sont codées et gérées dans le gestionnaire d’état Pinia (exemples : films et genres).
On souhaite réaliser une version de cette application accédant à un serveur qui stocke les données. Pour ce faire on utilisera une spécification OpenAPI, un serveur simulé Prism et des composables. TanStack /Vue Query générés par Orval.
Arborescence
src/
├── main.js
└── App.vue              ← composant racine de l'application Vue
└── views/
├── AccueilView.vue      ← page d'accueil
└── CatalogueView.vue    ← page de catalogue de films (liste de liens)
└── FilmDetailsView.vue  ← page affichant les détails d'un film
└── FilmNouveauView.vue  ← page d'ajout d'un nouveau film
└── components/
    ├── FilmAjout.vue    ← composant d'ajout de film
    └── FilmFiltrage.vue ← composant de filtrage de films
    └── FilmListe.vue    ← composant de liste de films
    └── FilmFiche.vue    ← composant fiche individuelle de film
└── stores/
    └── films.js         ← état global de l'application (Pinia)
└── router/
    └──index.js          ← routes de l'application (Vue Router)


1. Identifier les ressources qui seront stockées et accédées sur le serveur.

   - La ressource /films  pour accéder a tout les films et créer un nouveau film et aussi faire le filtre sur le genre.
   - La ressource /films/{id} pour accéder à un films, le supprimer ou le modifier.
   - La ressource /genres pour lister tout les genres existant.

2. Identifier les actions sur ces ressources ; proposer une requête HTTP/ un point de terminaison pour chacune d'elles.

   | Opération                       | Ressource | Requête              |
   | ------------------------------- | --------- | -------------------- |
   | Liste films                     | GET       | /films               |
   | Récupérer un film               | GET       | /films/{id}          |
   | Créer un film                   | POST      | /films               |
   | Mettre à jours un film          | PUT       | /films/{id}          |
   | Supprimer un film               | DELETE    | /films/{id}          |
   | Lister tous les genres          | GET       | /genres              |
   | Filtrer les films pour un genre | GET       | /films?genre={genre} |

3. En déduire une spécification OpenAPI 3.0 de l'interface client-serveur, sous la forme d'un fichier openapi.yaml ; la valider par rapport à la norme.

   Le fichier openapi.yaml à été repris du cours puis amélioré.
   Commande : npx @redocly/cli lint openapi.yaml.
   Voir si il manque des erreurs a recuperer coté serveur 4XX, 5XX

4. Déterminer si l’application a besoin de gérer un état purement client (indépendant de l’état serveur) et commun à plusieurs vues/composants ; justifier à la suite le maintien ou la suppression de Pinia dans la nouvelle version de l’application.
[A revoir]
 Dans l'application il n'y a pas besoin de gérer un état puremement client car il n'y a pas de données qui doivent être stockées localements comme par exemple les préférences utilisateur ou un pannier. Notre application ne gère pas les utilisateurs non plus juste une applications de gestion de films. On peut se passer de la librairie pinia.

5. Créer un nouveau projet Vue avec Vite et s’y placer ; y copier le fichier openapi.yaml et les fichiers source de l’application frontend pure disponible dans le cours.
   npm create vue@latest .
   npm install
   npm run dev

6. Démarrer un serveur simulé Prism à partir de la spécification d’interface (donner la ou les commandes ainsi que les fichiers à éventuellement créer ou modifier).
 Commande de démarrage serveur prism : npx @stoplight/prism-cli mock openapi.yaml
  assets:
  - header.css  ← Css pour la partie navigation  (crée)
  - root.css    ← Css pour la partie racine de l'application couleur, font (crée)
  - style.css   ← Css pour le style globale (crée)
components:
  - FilmList.vue     ← composant liste de films
  - FilmFiche.vue    ← composant fiche individuelle de film
  - FilmFiltrage.vue ← composant de filtrage des films
  - FilmListe.vue    ← composant liste de films
  - Header.vue       ← composant de navigation
router:
  - index.ts          ← routes de l'application (Vue Router)
sotres:
  - films.ts          ← état global de l'application (Pinia)
views:
  - AccueilView.vue      ← page d'accueil
  - CatalogueView.vue    ← page de catalogue de films (liste de liens)
  - FilmDetailsView.vue  ← page affichant les détails d'un film
  - FilmNouveauView.vue  ← page d'ajout d'un nouveau film
- App.vue  ← composant racine de l'application Vue
- main.ts
7. Générer avec Orval des composables TanStack /Vue Query utilisant fetch (donner la ou les commandes, les fichiers à éventuellement créer ou modifier, le nom du ou des fichiers générés).
Commande :
 - npm install -D orval
 - npm install @tanstack/vue-query
8. Identifier les fichiers (et répertoires) qui éventuellement ne seront plus utiles dans la version client-serveur de l’application, expliquer pourquoi, puis les effacer.

9. Identifier les fichiers (et répertoires) qui seront éventuellement créés ou modifiés et expliquer pourquoi.

10. En déduire le code commenté du composant racine, des vues, des autres composants et des autres fichiers d’une application Vue.js de cinémathèque accédant à un serveur via l’interface spécifiée précédemment.

11. Donner l’arborescence de cette nouvelle version de l’application, en indiquant pour chaque fichier son état par rapport à la version du cours : « inchangé »,  « nouveau », « généré » ou « modifié » (les fichiers éventuellement supprimés ne doivent pas apparaître).

12. Tester l’accès au serveur de cette application et son bon fonctionnement ; réaliser les captures d’écran qui vous semblent utiles pour en rendre compte (navigateur, terminal, etc.).



Ressource: 
 - https://www.youtube.com/watch?v=V4QIuM0fjCs
 - https://www.youtube.com/watch?v=YJK03LdXwfQ  --> 3 minutes 30 secondes et 7 min 10 sec
 - https://www.youtube.com/watch?v=1LpItQ3vPeQ