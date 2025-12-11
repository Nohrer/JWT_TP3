import './UserProfile.css';

function UserProfile({ userInfo }) {
  const getRoleBadgeClass = (role) => {
    if (role === 'ROLE_ADMIN') return 'badge-admin';
    if (role === 'ROLE_STUDENT') return 'badge-student';
    return 'badge-default';
  };

  return (
    <div className="user-profile">
      <div className="profile-card">
        <div className="profile-avatar">
          {userInfo.firstName?.charAt(0)}{userInfo.lastName?.charAt(0)}
        </div>
        <div className="profile-info">
          <h2>{userInfo.firstName} {userInfo.lastName}</h2>
          <p className="profile-username">@{userInfo.username}</p>
          <p className="profile-email">📧 {userInfo.email}</p>
          
          <div className="profile-roles">
            <span className="roles-label">Rôles :</span>
            {userInfo.roles && userInfo.roles.map((role, index) => (
              <span key={index} className={`role-badge ${getRoleBadgeClass(role)}`}>
                {role.replace('ROLE_', '')}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserProfile;
