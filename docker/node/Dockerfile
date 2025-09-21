FROM node:18
WORKDIR /var/www

# Copie uniquement les fichiers nécessaires pour npm install
COPY package.json .
COPY package-lock.json .

RUN npm install

# Copie le reste du code après l'installation des dépendances
COPY . .

CMD ["npm", "run", "dev"]
