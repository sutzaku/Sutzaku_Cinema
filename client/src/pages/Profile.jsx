import { Heart, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Profile.css';

const Profile = () => {
  const { user, favorites, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const joinDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '';

  return (
    <div className="page page-padded profile-page" id="profile-page">
      <div className="profile-bg" />
      <div className="container">
        <div className="profile__card glass animate-scale-in">
          <div className="profile__avatar">
            {user?.username?.charAt(0).toUpperCase()}
          </div>

          <h1 className="profile__name">{user?.username}</h1>
          <p className="profile__email">{user?.email}</p>

          <div className="profile__stats">
            <div className="profile__stat">
              <span className="profile__stat-value">{favorites?.length || 0}</span>
              <span className="profile__stat-label">Favorites</span>
            </div>
            <div className="profile__stat">
              <span className="profile__stat-value">{joinDate || '—'}</span>
              <span className="profile__stat-label">Member Since</span>
            </div>
          </div>

          <div className="profile__actions">
            <button
              onClick={() => navigate('/favorites')}
              className="btn btn-secondary"
              id="profile-view-favorites"
            >
              <Heart size={16} /> View Favorites
            </button>
            <button
              onClick={handleLogout}
              className="btn btn-danger"
              id="profile-logout"
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
