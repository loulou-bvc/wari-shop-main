# 🛠️ Wari Shop — Projet Laravel + React + Docker

Bienvenue sur le projet **Wari Shop**, une base e-commerce moderne utilisant Laravel, Inertia.js, React, Breeze, Sanctum, TailwindCSS et Docker.

---

## 🚀 Stack technique

| Élément     | Description                                 |
|-------------|---------------------------------------------|
| Laravel     | Framework backend PHP (v12.x)               |
| Breeze      | Kit d'authentification starter              |
| Inertia.js  | Pont Laravel ⇄ React                        |
| React       | Front-end dynamique                         |
| TailwindCSS | Framework CSS moderne                       |
| Sanctum     | Authentification API sécurisée              |
| Docker      | Conteneurisation des services               |
| Nginx       | Serveur web                                 |
| MySQL       | Base de données relationnelle               |
| Redis       | Cache / Queue                               |
| PhpMyAdmin  | Interface de gestion de la BDD              |

---

## 📁 Structure Docker

- `docker-compose.yml` : orchestre les services
- `docker/php/Dockerfile` : image PHP 8.2 + Composer + NPM
- `docker/php/supervisord.conf` : lance php-fpm & Horizon
- `docker/nginx/default.conf` : configuration Nginx

---

## ▶️ Lancer le projet

```bash
./setup.sh
```

Ce script :
- lance Docker
- installe les dépendances
- compile les assets
- lance les migrations
- génère la clé Laravel

---

## 📦 Scripts utiles

```bash
# Lancer les conteneurs
docker compose up -d

# Accéder au conteneur Laravel
docker compose exec laravel_app bash

# Compiler le front (hot reload)
npm run dev

# Compiler le front (prod)
npm run build
```

---

## ✅ Vérification post-installation

- Accès : http://localhost:8080
- PhpMyAdmin : http://localhost:8081 (user: laravel / pass: root)

---

## 🧹 Astuces

- Pour supprimer les fichiers doublons :
```bash
find . -type f \( -name "* 2.php" -o -name "* copie.php" -o -name "* (1).php" \) -exec rm -v {} +
```

- Pour vider proprement :
```bash
docker compose down -v --remove-orphans
```

---

> Géré avec ❤️ par Loulou
