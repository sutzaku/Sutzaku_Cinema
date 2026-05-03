import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import * as api from '../services/api';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('sutzaku_token'));
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState([]);

  // Load user on mount if token exists
  useEffect(() => {
    const loadUser = async () => {
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const { user: userData } = await api.getUser();
        setUser(userData);
        setFavorites(userData.favorites || []);
      } catch {
        // Token invalid / expired
        localStorage.removeItem('sutzaku_token');
        setToken(null);
        setUser(null);
        setFavorites([]);
      } finally {
        setLoading(false);
      }
    };
    loadUser();
  }, [token]);

  const loginUser = useCallback(async (email, password) => {
    const data = await api.login(email, password);
    localStorage.setItem('sutzaku_token', data.token);
    setToken(data.token);
    setUser(data.user);
    setFavorites(data.user.favorites || []);
    return data;
  }, []);

  const registerUser = useCallback(async (username, email, password) => {
    const data = await api.register(username, email, password);
    localStorage.setItem('sutzaku_token', data.token);
    setToken(data.token);
    setUser(data.user);
    setFavorites(data.user.favorites || []);
    return data;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('sutzaku_token');
    setToken(null);
    setUser(null);
    setFavorites([]);
  }, []);

  const isFavorite = useCallback(
    (movieId) => favorites.includes(movieId),
    [favorites]
  );

  const toggleFavorite = useCallback(
    async (movieId) => {
      if (!user) return false;
      try {
        if (isFavorite(movieId)) {
          const data = await api.removeFavorite(movieId);
          setFavorites(data.favorites);
        } else {
          const data = await api.addFavorite(movieId);
          setFavorites(data.favorites);
        }
        return true;
      } catch {
        return false;
      }
    },
    [user, isFavorite]
  );

  const value = {
    user,
    token,
    loading,
    favorites,
    loginUser,
    registerUser,
    logout,
    isFavorite,
    toggleFavorite,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;
