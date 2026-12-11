import React, { createContext, useContext, useState } from 'react';
import { loginUserApi, registerUserApi } from '../services/api';

const DEFAULT_DEMO_USER = {
  id: 1,
  fullName: 'Aarav Sharma',
  email: 'aarav.sharma@gmail.com',
  phone: '+91 98450 23489',
  profilePhotoUrl:
    'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
  role: 'COMMUTER',
  loginCount: 1,
  lastLoginAt: new Date().toISOString(),
  createdAt: new Date().toISOString(),
  token: 'debp-blr-demo-session'
};

const AuthContext = createContext();

/**
 * Records or updates user login details in localStorage ('ebus_users_local')
 * so /admin/users reflects logins even if the backend is running in offline preview mode.
 */
function upsertLocalUserRecord(userObj) {
  try {
    const existing = JSON.parse(localStorage.getItem('ebus_users_local') || '[]');
    const now = new Date().toISOString();
    const index = existing.findIndex(
      (u) => u.email.toLowerCase() === userObj.email.toLowerCase()
    );

    if (index >= 0) {
      const prev = existing[index];
      existing[index] = {
        ...prev,
        ...userObj,
        loginCount: userObj.loginCount || (prev.loginCount || 0) + 1,
        lastLoginAt: userObj.lastLoginAt || now
      };
    } else {
      existing.unshift({
        id: userObj.id || Date.now(),
        fullName: userObj.fullName,
        email: userObj.email,
        phone: userObj.phone || '+91 98450 00000',
        profilePhotoUrl: userObj.profilePhotoUrl || DEFAULT_DEMO_USER.profilePhotoUrl,
        role: userObj.role || 'COMMUTER',
        loginCount: userObj.loginCount || 1,
        lastLoginAt: userObj.lastLoginAt || now,
        createdAt: userObj.createdAt || now
      });
    }
    localStorage.setItem('ebus_users_local', JSON.stringify(existing));
  } catch {
    // Ignore localStorage quota issues
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('ebus_user');
    const wasLoggedOut = localStorage.getItem('ebus_logged_out') === 'true';

    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      upsertLocalUserRecord(parsed);
      return parsed;
    }
    if (!wasLoggedOut) {
      localStorage.setItem('ebus_user', JSON.stringify(DEFAULT_DEMO_USER));
      localStorage.setItem('ebus_token', DEFAULT_DEMO_USER.token);
      upsertLocalUserRecord(DEFAULT_DEMO_USER);
      return DEFAULT_DEMO_USER;
    }
    return null;
  });

  const login = async (email, password) => {
    try {
      const response = await loginUserApi({ email, password });
      persistSession(response);
      return response;
    } catch (error) {
      // Offline preview fallback for demo or newly registered local accounts
      if (error.isNetworkError) {
        const normalized = email.trim().toLowerCase();
        if (normalized === 'aarav.sharma@gmail.com' && password === 'demo1234') {
          const demoSession = {
            ...DEFAULT_DEMO_USER,
            lastLoginAt: new Date().toISOString()
          };
          persistSession(demoSession);
          return demoSession;
        }
        const localUsers = JSON.parse(localStorage.getItem('ebus_users_local') || '[]');
        const matched = localUsers.find((u) => u.email.toLowerCase() === normalized);
        if (matched && (!matched.password || matched.password === password)) {
          const updated = { ...matched, lastLoginAt: new Date().toISOString() };
          persistSession(updated);
          return updated;
        }
      }
      throw error;
    }
  };

  const register = async (formData) => {
    try {
      const response = await registerUserApi(formData);
      persistSession(response);
      return response;
    } catch (error) {
      if (error.isNetworkError) {
        const now = new Date().toISOString();
        const localNewUser = {
          id: Date.now(),
          fullName: formData.fullName.trim(),
          email: formData.email.trim().toLowerCase(),
          phone: formData.phone.trim(),
          profilePhotoUrl: DEFAULT_DEMO_USER.profilePhotoUrl,
          role: 'COMMUTER',
          loginCount: 1,
          lastLoginAt: now,
          createdAt: now,
          password: formData.password,
          token: `debp-local-${Date.now()}`
        };
        persistSession(localNewUser);
        return localNewUser;
      }
      throw error;
    }
  };

  const persistSession = (authData) => {
    localStorage.removeItem('ebus_logged_out');
    upsertLocalUserRecord(authData);
    localStorage.setItem('ebus_user', JSON.stringify(authData));
    localStorage.setItem('ebus_token', authData.token || 'debp-blr-session');
    setUser(authData);
  };

  const logout = () => {
    localStorage.removeItem('ebus_user');
    localStorage.removeItem('ebus_token');
    localStorage.setItem('ebus_logged_out', 'true');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: Boolean(user) }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
