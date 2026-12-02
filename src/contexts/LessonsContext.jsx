import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import api from '../services/api';
import { useAuth } from './AuthContext';
const LessonsContext = createContext(null);
export function useLessons() { const ctx = useContext(LessonsContext); if (!ctx) throw new Error('LessonsProvider ausente'); return ctx; }
export function LessonsProvider({ children }) {
  const { user } = useAuth();
  const userId = user?.id;
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [userProgress, setUserProgress] = useState(null);
  const active = useRef(null);
  const loadLessons = useCallback(async () => {
    active.current?.abort();
    const controller = new AbortController(); active.current = controller;
    setLoading(true); setError('');
    try {
      const data = await api.getLessons(controller.signal);
      if (!controller.signal.aborted) setLessons([...data].sort((a,b) => a.order_index - b.order_index));
    } catch (err) { if (!controller.signal.aborted) setError(err.message); }
    finally { if (!controller.signal.aborted) setLoading(false); }
  }, []);
  const loadUserProgress = useCallback(async (signal) => {
    try { const result = await api.getUserProgress(signal); if (!signal?.aborted) setUserProgress(result); }
    catch { if (!signal?.aborted) setUserProgress(null); }
  }, []);
  useEffect(() => {
    const controller = new AbortController();
    setLessons([]); setUserProgress(null); setError('');
    if (userId != null) { void loadLessons(); void loadUserProgress(controller.signal); }
    else setLoading(false);
    return () => { active.current?.abort(); controller.abort(); };
  }, [userId, loadLessons, loadUserProgress]);
  async function completeLesson(id, answer) {
    const result = await api.completeLesson(id, answer);
    if (result.correct) {
      setLessons(prev => prev.map(l => l.id === id ? { ...l, is_completed: true, explanation: result.explanation } : l));
      void loadUserProgress();
    }
    return result;
  }
  async function createLesson(body) { const result = await api.createLesson(body); await loadLessons(); return result; }
  return <LessonsContext.Provider value={{ lessons, loading, error, userProgress, loadLessons, loadUserProgress, getLessonById: api.getLessonById, completeLesson, createLesson }}>{children}</LessonsContext.Provider>;
}
