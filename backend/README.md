# Backend E-Learning

## Description
API REST sécurisée avec Spring Boot, OAuth2 et Keycloak.

## Démarrage

```bash
cd backend
mvn spring-boot:run
```

L'API sera disponible sur http://localhost:8081

## Endpoints

- `GET /courses` - Liste des cours (STUDENT + ADMIN)
- `POST /courses` - Créer un cours (ADMIN uniquement)
- `GET /me` - Informations utilisateur et claims JWT
