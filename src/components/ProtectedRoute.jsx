import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Brand, Loading, Notice } from './OrbitUI';
export default function ProtectedRoute({children,admin=false}){const {user,loading,error,checkAuthStatus}=useAuth();if(loading)return <main className="center-screen"><Brand/><Loading>Verificando sua sessão…</Loading></main>;if(error)return <main className="center-screen"><Brand/><Notice>{error}</Notice><button className="btn primary" onClick={()=>checkAuthStatus()}>Tentar novamente</button><Link className="btn secondary" to="/login">Voltar ao login</Link></main>;if(!user)return <Navigate to="/login" replace/>;if(admin&&!user.is_admin)return <Navigate to="/plataforma" replace/>;return children;}
