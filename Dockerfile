# Étape 1 : Construction
FROM node:20-alpine as builder

WORKDIR /app

# On copie uniquement le package.json pour installer les dépendances
COPY package.json ./

# IMPORTANT : On utilise 'install' car vous n'avez pas de lockfile synchronisé
RUN npm install

# On copie le reste du projet
COPY . .

# Arguments pour l'API
ARG VITE_MISTRAL_API_KEY
ENV VITE_MISTRAL_API_KEY=$VITE_MISTRAL_API_KEY

# Compilation
RUN npm run build

# Étape 2 : Serveur Web
FROM nginx:alpine

# Copie des fichiers compilés
COPY --from=builder /app/dist /usr/share/nginx/html

# Config Nginx (nécessaire pour React)
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]