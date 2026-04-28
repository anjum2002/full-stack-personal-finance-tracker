import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem('fintrack-user');
    return stored ? JSON.parse(stored) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('fintrack-token'));

  useEffect(() => {
    if (token && user) {
      localStorage.setItem('fintrack-token', token);
      localStorage.setItem('fintrack-user', JSON.stringify(user));
    } else {
      localStorage.removeItem('fintrack-token');
      localStorage.removeItem('fintrack-user');
    }
  }, [token, user]);

  const login = ({ token: jwt, user: profile }) => {
    setToken(jwt);
    setUser(profile);
  };

  const logout = () => {
    setToken(null);
    setUser(null);
  };

  const isAuthenticated = Boolean(token && user);
  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isAuthenticated, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
