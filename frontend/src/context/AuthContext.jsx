import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  api,
  getStoredToken,
  getStoredUser,
  setStoredToken,
  setStoredUser,
} from '../lib/api';

const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => (getStoredToken() ? getStoredUser() : null));
  const [loading, setLoading] = useState(() => Boolean(getStoredToken() && !getStoredUser()));

  useEffect(() => {
    const token = getStoredToken();
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }
    api
      .me()
      .then((res) => {
        setStoredUser(res.user);
        setUser(res.user);
      })
      .catch((err) => {
        if (err?.status === 401 || !getStoredUser()) {
          setStoredToken(null);
          setUser(null);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const signIn = async (email, password) => {
    const res = await api.signIn(email, password);
    setStoredToken(res.token);
    setStoredUser(res.user);
    setUser(res.user);
    return res.user;
  };

  const signUp = async (fullName, email, password) => {
    const res = await api.signUp(fullName, email, password);
    setStoredToken(res.token);
    setStoredUser(res.user);
    setUser(res.user);
    return res.user;
  };

  const signOut = () => {
    setStoredToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
