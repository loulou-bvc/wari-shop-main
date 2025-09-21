#!/bin/bash

echo "🚀 Lancement du setup complet..."

# Étape 1 : Lancer les conteneurs
echo "🔧 Démarrage des conteneurs Docker..."
docker compose up -d --build

# Étape 2 : Accéder au conteneur app et effectuer les commandes Laravel
echo "⚙️ Installation des dépendances dans le conteneur Laravel..."
docker compose exec app bash -c "
  composer install &&
  npm install &&
  npm run build &&
  php artisan migrate &&
  php artisan key:generate &&
  chmod -R 775 storage bootstrap/cache
"

echo "✅ Setup terminé ! Le projet est prêt à être utilisé sur http://localhost:8080 🚀"
