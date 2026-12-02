import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import api from '../services/api';
const AuthContext = createContext(null);
export function useAuth() { const ctx = useContext(AuthContext); if (!ctx) throw new Error('AuthProvider ausente'); return ctx; }
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const checkAuthStatus = useCallback(async (signal) => {
    setLoading(true); setError('');
    try { const data = await api.getUserStatus(signal); if (!signal?.aborted) setUser(data.is_authenticated ? data.user : null); }
    catch (err) { if (err.name !== 'AbortError' && !signal?.aborted) { setUser(null); setError(err.message); } }
    finally { if (!signal?.aborted) setLoading(false); }
  }, []);
  useEffect(() => { const controller = new AbortController(); void checkAuthStatus(controller.signal); return () => controller.abort(); }, [checkAuthStatus]);
  async function login(credentials) {
    const data = await api.loginUser(credentials);
    // Confirmar que o navegador realmente persistiu o cookie antes de navegar.
    const status = await api.getUserStatus();
    if (!status.is_authenticated || !status.user) throw new Error('Login recebido, mas a sessão não foi mantida. Confira os cookies e o proxy da Vercel.');
    setUser(status.user); setError(''); return data;
  }
  async function logout() { try { await api.logoutUser(); } catch (err) { if (err.status !== 401) throw err; } setUser(null); }
  async function updateProfile(body) { const data = await api.updateProfile(body); setUser(data.user); return data; }
  const updateUserPoints = points => setUser(prev => prev ? { ...prev, points } : prev);
  return <AuthContext.Provider value={{ user, loading, error, isAuthenticated: Boolean(user), login, logout, register: api.registerUser, updateProfile, updateUserPoints, checkAuthStatus }}>{children}</AuthContext.Provider>;
}
