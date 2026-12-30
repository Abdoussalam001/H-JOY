# Elgor Creative Hub

Site créatif en français pour le collectif de Libreville. Le projet comprend une visite 3D interactive, des pages rendues côté serveur, une base SQLite persistante, un portfolio extensible, un formulaire de contact et un atelier éditorial local.

## Démarrage

Installer Node.js 22.13 ou supérieur, puis depuis le dossier du projet

~~~
npm ci
npm run build
npm start
~~~

Ouvrir http://localhost:3000. La base data/hub.sqlite est créée au premier démarrage si elle est absente. Le port peut être changé avec la variable PORT. Une autre destination persistante peut être définie avec HUB_DATA_DIR.

## Architecture

- server.mjs lance le serveur HTTP, sert les ressources et reçoit les demandes.
- views.mjs contient les pages et composants éditoriaux réutilisables.
- lib.mjs regroupe les libellés, chemins et icônes.
- public/ contient les styles, scripts, polices et médias optimisés.
- data/seed.mjs fournit les contenus initiaux communiqués.
- data/store.mjs gère la persistance SQLite et les migrations de data/migrations/.
- tools/ contient l’atelier éditorial local, l’import, la médiathèque et la boîte de réception.
- notify.mjs prépare les notifications facultatives par e-mail.
- tests/ contient les tests automatisés.

Les contenus publics sont lus depuis la base à chaque page. Les styles regroupent les variables graphiques et les paramètres éditoriaux permettent de modifier la palette et les familles de caractères. Les logos Elgor Beatz fournis sont utilisés dans la navigation, la régie, le pied de page et le contact. Les portraits H et JoyMaker sont associés d’après les noms des fichiers fournis.

## Studio 3D

La page /studio permet de visiter la régie et les cinq univers. Les liens directs vers chaque espace fonctionnent aussi sans JavaScript. La caméra s’oriente par déplacement du pointeur, glissement horizontal ou touches fléchées. Le bouton de recentrage rétablit la vue initiale. Les scènes respectent la préférence de mouvement réduit et affichent un rendu WebP si WebGL est indisponible.

- public/studio/geometry.js construit les équipements et leurs éléments.
- public/studio/scenes.js compose les pièces, les éclairages et les équipements.
- public/studio/materials.js génère les matériaux et textures des écrans.
- public/studio/experience.js gère le rendu Three.js, la caméra et les transitions GSAP.
- public/studio/ui.js relie la navigation au rendu et charge la scène à proximité de l’écran.
- public/environments/ contient les rendus fixes des six scènes.
- public/branding/ contient les logos fournis, recadrés pour l’affichage.

Les modèles sont procéduraux. Aucun fichier GLB, environnement HDR ou morceau musical externe n’est inclus. Les scènes illustrent les espaces créatifs du Hub. Les indicateurs animés restent silencieux. Les textures et les bibliothèques sont servies localement.

Le lien WhatsApp apparaît lorsque le numéro est confirmé dans les paramètres avec whatsappConfirmed. Les liens téléphoniques et e-mail restent disponibles.

## Atelier éditorial local

~~~
npm run editor
~~~

Ouvrir dans un navigateur le fichier data/editor-local.html indiqué par la commande. Cet atelier fonctionne sur un instantané local. Modifier les contenus, ajouter les réalisations et choisir leurs pôles, puis exporter le fichier JSON. Importer ensuite l’édition téléchargée.

~~~
npm run import -- "chemin/vers/elgor-edition.json"
~~~

Les pages publiques reflètent les modifications après actualisation. Régénérer l’atelier pour lire les nouvelles demandes. Le fichier local peut contenir des données de contact. Le conserver avec les données de travail.

Les rubriques disponibles couvrent les paramètres, pôles, membres, projets, collaborations, reconnaissances, événements, réseaux, publications sélectionnées, médias et demandes. Pour une réalisation, renseigner un identifiant URL unique, le pôle, la catégorie, le titre et les informations disponibles. Les types de média reconnus sont audio, video, youtube, soundcloud et lien. Pour YouTube et SoundCloud, fournir l’URL du contenu. Les lecteurs externes se chargent à la demande.

### Médias

Ajouter un fichier autorisé avec sa description, puis copier le chemin affiché dans le champ correspondant de l’atelier.

~~~
npm run media -- "chemin/vers/visuel.webp" "Description du visuel"
~~~

Formats pris en charge par cette commande

- Images WebP, PNG et JPEG
- Audio MP3, WAV et OGG
- Vidéo MP4 et WebM
- Documents PDF

Redémarrer le serveur après l’ajout d’un fichier pour qu’il soit pris en compte. Préférer des images WebP adaptées aux dimensions d’affichage.

### Demandes

Les demandes sont enregistrées dans SQLite. L’atelier permet de consulter leur contenu et de modifier leur statut. Une consultation en ligne de commande est également disponible.

~~~
npm run inbox
npm run inbox -- 1 "En cours"
~~~

Le formulaire peut être soumis sans JavaScript. Le lien WhatsApp prépare un message à partir des champs renseignés. Les liens téléphoniques et e-mail ouvrent les applications du visiteur.

### Notifications e-mail

Copier .env.example vers .env et renseigner RESEND_API_KEY et RESEND_FROM pour activer les notifications Resend. L’expéditeur doit être accepté par le service. Le destinataire est l’adresse définie dans les paramètres du Hub. La demande reste enregistrée si la notification échoue. Sans configuration, aucun e-mail automatique n’est envoyé.

Documentation du fournisseur https://resend.com/features/email-api

## Déploiement

Exécuter npm start sur un hébergement compatible Node.js disposant d’un disque persistant. Conserver le répertoire de données et les médias entre les déploiements. Configurer PORT selon l’hébergeur. Renseigner l’URL publique dans les paramètres de l’atelier pour activer les URL canoniques et remplir le sitemap.

L’administration fournie est locale et fonctionne par export et import. Une interface d’administration web avec authentification, des autorisations multiutilisateurs et une protection contre les soumissions abusives restent à intégrer avant une mise en ligne ouverte. Aucun compte administrateur web n’est créé par ce projet. Les envois réels d’e-mails nécessitent la configuration du fournisseur.

### Sauvegarde et restauration

Arrêter le serveur avant de copier data/hub.sqlite et public/media/. Sauvegarder également les paramètres de déploiement selon les pratiques de l’hébergeur. Pour restaurer, arrêter le serveur, remettre les fichiers sauvegardés à leur emplacement, puis relancer et vérifier les pages et demandes.

## Vérifications

~~~
npm run build
npm run lint
npm test
~~~

La compilation prépare les bibliothèques locales et vérifie les ressources du studio. La commande lint vérifie la syntaxe JavaScript. Les tests couvrent les pages publiques, la visite 3D, les ressources, la présélection du pôle, les demandes, les fiches de projets et une notification simulée. Le projet utilise JavaScript sans étape de vérification TypeScript. L’envoi réel dépend des identifiants et du service configuré. Les performances sur les appareils et l’hébergement final restent à mesurer.

## Crédits

Les portraits H1–H3 et J1–J3 ont été fournis avec le brief. Les autres photographies sont des illustrations éditoriales.

- Studio C Control Room, Nicholas Springer, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Studio_C_Control_Room.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Versions WebP redimensionnées, recadrées et ajustées à l’affichage.
- [Recording studio console](https://commons.wikimedia.org/wiki/File:Recording_studio_console_for_DAW_work_(2016-03-23_15.01.29_by_DayronV_@pixabay_1290087).jpg), Dayron Villaverde, CC0.
- [Microphone 1](https://commons.wikimedia.org/wiki/File:Microphone_1.jpg), freestocks, CC0.
- [Blackmagic camera 2](https://commons.wikimedia.org/wiki/File:Blackmagic_camera_2.jpg), Syced, CC0.
- Barlow Condensed et Manrope sont distribuées sous SIL Open Font License. Les licences figurent dans public/fonts/.
