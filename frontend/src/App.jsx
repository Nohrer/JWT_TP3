import { useState, useEffect } from 'react';
import keycloak from './keycloak';
import api from './api';
import CourseList from './components/CourseList';
import CourseManagement from './components/CourseManagement';
import UserProfile from './components/UserProfile';
import './App.css';

function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [userInfo, setUserInfo] = useState(null);
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    initKeycloak();
  }, []);

  const initKeycloak = async () => {
    try {
      const authenticated = await keycloak.init({
        onLoad: 'login-required',
        checkLoginIframe: false,
      });

      if (authenticated) {
        setAuthenticated(true);
        await loadUserData();
      }
    } catch (error) {
      console.error('Erreur d\'initialisation Keycloak:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadUserData = async () => {
    try {
      // Récupérer les informations depuis le backend
      const response = await api.get('/me');
      setUserInfo(response.data);
      setRoles(response.data.roles || []);
    } catch (error) {
      console.error('Erreur lors de la récupération des infos utilisateur:', error);
    }
  };

  const handleLogout = () => {
    keycloak.logout({
      redirectUri: window.location.origin,
    });
  };

  const isAdmin = () => roles.includes('ROLE_ADMIN');
  const isStudent = () => roles.includes('ROLE_STUDENT');

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Chargement...</p>
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="loading-container">
        <p>Authentification en cours...</p>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>🎓 E-Learning Platform</h1>
          <div className="header-actions">
            {userInfo && (
              <span className="user-greeting">
                Bonjour, {userInfo.firstName || userInfo.username}
              </span>
            )}
            <button onClick={handleLogout} className="logout-btn">
              Déconnexion
            </button>
          </div>
        </div>
      </header>

      <main className="app-main">
        <div className="container">
          {userInfo && <UserProfile userInfo={userInfo} />}

          {(isStudent() || isAdmin()) && (
            <section className="section">
              <h2>📚 Cours disponibles</h2>
              <CourseList />
            </section>
          )}

          {isAdmin() && (
            <section className="section admin-section">
              <h2>⚙️ Gestion des cours (Admin)</h2>
              <CourseManagement />
            </section>
          )}

          {!isStudent() && !isAdmin() && (
            <div className="no-access">
              <p>Vous n'avez pas de rôle assigné. Contactez l'administrateur.</p>
            </div>
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>E-Learning Platform - Sécurisé avec Keycloak & OAuth2</p>
      </footer>
    </div>
  );
}

export default App;
