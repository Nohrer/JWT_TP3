# E-Learning Platform - Sécurisée avec OAuth2 & Keycloak

Plateforme d'apprentissage en ligne sécurisée utilisant OAuth2/OIDC avec Keycloak, Spring Boot et React.

## 📋 Architecture

```
┌─────────────┐      OIDC Flow       ┌─────────────┐
│             │◄────────────────────►│             │
│   React     │                      │  Keycloak   │
│  (Port 3000)│                      │  (Port 8080)│
│             │                      │             │
└──────┬──────┘                      └─────────────┘
       │
       │ Bearer Token
       │ (JWT)
       ▼
┌─────────────┐
│ Spring Boot │
│  REST API   │
│ (Port 8081) │
└─────────────┘
```

## 🚀 Fonctionnalités

### Authentification & Sécurité
- ✅ OAuth2 + OIDC avec Keycloak
- ✅ JWT Token validation
- ✅ Gestion automatique du refresh token
- ✅ Single Sign-On (SSO)
- ✅ Protection CORS

### Gestion des rôles
- **ROLE_STUDENT** : Consultation des cours
- **ROLE_ADMIN** : Gestion complète des cours (CRUD)

### API Backend (Spring Boot)
- `GET /api/courses` - Liste des cours (STUDENT + ADMIN)
- `POST /api/courses` - Créer un cours (ADMIN uniquement)
- `PUT /api/courses/{id}` - Modifier un cours (ADMIN uniquement)
- `DELETE /api/courses/{id}` - Supprimer un cours (ADMIN uniquement)
- `GET /api/me` - Informations utilisateur + rôles

### Interface Frontend (React)
- 🎓 Affichage profil utilisateur (nom, email, rôles)
- 📚 Section "Cours disponibles" (tous les utilisateurs authentifiés)
- ⚙️ Section "Gestion des cours" (ADMIN uniquement)
- 🔐 Logout avec redirection Keycloak

## 📦 Prérequis

- Java 17+
- Maven
- Node.js 18+
- Keycloak 26.x

## ⚙️ Configuration Keycloak

### 1. Démarrer Keycloak
```bash
cd /home/nohrer/Downloads/keycloak-26.4.5/bin
./kc.sh start-dev
```

### 2. Configuration manuelle (http://localhost:8080)

**Realm** : `elearning-realm`

**Client** : `react-client`
- Type : OpenID Connect
- Client authentication : OFF (public)
- Standard flow : ON
- Valid redirect URIs : `http://localhost:3000/*`
- Web origins : `http://localhost:3000`

**Rôles (Realm roles)** :
- `ROLE_ADMIN`
- `ROLE_STUDENT`

**Utilisateurs** :
- **user1** : ROLE_STUDENT (password: `password`)
- **admin1** : ROLE_ADMIN (password: `password`)

**Client Scope Mapper** :
- Dans Client scopes → roles → Mappers
- Type : User Realm Role
- Token Claim Name : `roles`
- Add to userinfo : ON

## 🏃 Démarrage

### Backend (Spring Boot)
```bash
cd backend
mvn clean install
mvn spring-boot:run
```
Backend disponible sur : http://localhost:8081

### Frontend (React)
```bash
cd frontend
npm install
npm run dev
```
Frontend disponible sur : http://localhost:3000

## 🧪 Tests

### Via Postman

1. **Obtenir un token** :
```
POST http://localhost:8080/realms/elearning-realm/protocol/openid-connect/token
Content-Type: application/x-www-form-urlencoded

grant_type=password
client_id=react-client
username=admin1
password=password
```

2. **Appeler l'API** :
```
GET http://localhost:8081/api/courses
Authorization: Bearer <access_token>
```

3. **Tester restriction ADMIN** :
```
POST http://localhost:8081/api/courses
Authorization: Bearer <student_token>
Content-Type: application/json

{
  "title": "Nouveau cours",
  "description": "Description",
  "instructor": "Prof. Test",
  "duration": 20
}
```
→ Devrait retourner 403 Forbidden

### Via l'application

1. Ouvrez http://localhost:3000
2. Connectez-vous avec `user1` / `password`
   - Vous voyez : Profil + Liste des cours
   - Section "Gestion" cachée
3. Déconnectez-vous et reconnectez avec `admin1` / `password`
   - Vous voyez : Profil + Liste + Gestion des cours
   - Testez création/modification/suppression

## 📁 Structure du projet

```
JWT_TP3/
├── backend/                    # Spring Boot API
│   ├── src/main/java/com/elearning/
│   │   ├── config/
│   │   │   └── SecurityConfig.java
│   │   ├── controller/
│   │   │   ├── CourseController.java
│   │   │   └── UserController.java
│   │   ├── model/
│   │   │   └── Course.java
│   │   ├── dto/
│   │   │   └── UserInfoDTO.java
│   │   └── service/
│   │       └── CourseService.java
│   └── src/main/resources/
│       └── application.yml
│
└── frontend/                   # React SPA
    ├── src/
    │   ├── components/
    │   │   ├── CourseList.jsx
    │   │   ├── CourseManagement.jsx
    │   │   └── UserProfile.jsx
    │   ├── App.jsx
    │   ├── keycloak.js        # Configuration Keycloak
    │   └── api.js             # Axios + intercepteurs
    └── package.json

```

## 🔒 Gestion de la sécurité

### Backend
- JWT validation via `spring-security-oauth2-resource-server`
- Extraction des rôles depuis le claim `roles`
- Protection des endpoints avec `@PreAuthorize`
- Gestion CORS pour autoriser le frontend

### Frontend
- Initialisation Keycloak avec `onLoad: 'login-required'`
- Token ajouté automatiquement dans les headers (`Authorization: Bearer`)
- Refresh automatique du token avant expiration
- Redirection vers Keycloak en cas de 401
- Affichage conditionnel basé sur les rôles

## 🎯 Cas d'usage

| Action | STUDENT | ADMIN |
|--------|---------|-------|
| Voir profil | ✅ | ✅ |
| Liste des cours | ✅ | ✅ |
| Ajouter un cours | ❌ (403) | ✅ |
| Modifier un cours | ❌ (403) | ✅ |
| Supprimer un cours | ❌ (403) | ✅ |

## 📝 Technologies utilisées

**Backend** :
- Spring Boot 3.2.0
- Spring Security + OAuth2 Resource Server
- Java 17
- Maven

**Frontend** :
- React 18
- Vite
- Keycloak-js
- Axios

**Identity Provider** :
- Keycloak 26.4.5

## 🐛 Dépannage

### Le frontend ne se connecte pas à Keycloak
- Vérifiez que Keycloak est démarré sur le port 8080
- Vérifiez la configuration dans `frontend/src/keycloak.js`
- Vérifiez les redirect URIs dans Keycloak

### 401 Unauthorized sur l'API
- Vérifiez que le token est bien envoyé dans le header
- Vérifiez que l'issuer-uri est correct dans `application.yml`
- Vérifiez que le token n'est pas expiré

### 403 Forbidden sur POST/PUT/DELETE
- Vérifiez que l'utilisateur a bien le rôle `ROLE_ADMIN`
- Vérifiez le mapper dans Keycloak (claim `roles`)
- Vérifiez les logs du backend pour voir les authorities

## 📄 Licence

Projet éducatif - Université
