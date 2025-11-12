import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user exists in localStorage
    const storedUser = localStorage.getItem('todo-user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const user = { uid: 'demo-user', email };
    setUser(user);
    localStorage.setItem('todo-user', JSON.stringify(user));
    return user;
  };

  const signup = async (email, password) => {
    const user = { uid: 'demo-user', email };
    setUser(user);
    localStorage.setItem('todo-user', JSON.stringify(user));
    return user;
  };

  const logout = async () => {
    setUser(null);
    localStorage.removeItem('todo-user');
  };

  const value = {
    user,
    login,
    signup,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};