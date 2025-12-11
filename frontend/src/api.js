import axios from 'axios';
import keycloak from './keycloak';

const api = axios.create({
  baseURL: 'http://localhost:8081/api',
});

// Intercepteur pour ajouter le token dans chaque requête
api.interceptors.request.use(
  (config) => {
    if (keycloak.token) {
      config.headers.Authorization = `Bearer ${keycloak.token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Intercepteur pour gérer les erreurs
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response) {
      // Token expiré ou invalide
      if (error.response.status === 401) {
        try {
          await keycloak.updateToken(30);
          // Réessayer la requête avec le nouveau token
          error.config.headers.Authorization = `Bearer ${keycloak.token}`;
          return axios.request(error.config);
        } catch (refreshError) {
          // Échec du refresh, rediriger vers login
          keycloak.login();
        }
      }
      // Rôle insuffisant
      if (error.response.status === 403) {
        console.error('Accès refusé : rôle insuffisant');
      }
    }
    return Promise.reject(error);
  }
);

export default api;
