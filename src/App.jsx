import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { LessonsProvider } from './contexts/LessonsContext';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CoursePlatformPage from './pages/CoursePlatformPage';
import LessonPageWrapper from './pages/LessonPageWrapper';
import ProfilePage from './pages/ProfilePage';
import AdminContentBuilder from './pages/AdminContentBuilder';
import AdminUserManagement from './pages/AdminUserManagement';
function AppRoutes(){const {pathname}=useLocation();useEffect(()=>{const titles={'/login':'Entrar','/register':'Cadastro','/plataforma':'Central de comando','/perfil':'Meu perfil','/admin':'Criar missões','/admin/users':'Gerenciar usuários'};document.title=`${titles[pathname]||'Missão'} | ezDin`;window.scrollTo(0,0);},[pathname]);return <Routes><Route path="/login" element={<LoginPage/>}/><Route path="/register" element={<RegisterPage/>}/><Route path="/plataforma" element={<ProtectedRoute><CoursePlatformPage/></ProtectedRoute>}/><Route path="/aula/:id" element={<ProtectedRoute><LessonPageWrapper/></ProtectedRoute>}/><Route path="/perfil" element={<ProtectedRoute><ProfilePage/></ProtectedRoute>}/><Route path="/admin" element={<ProtectedRoute admin><AdminContentBuilder/></ProtectedRoute>}/><Route path="/admin/users" element={<ProtectedRoute admin><AdminUserManagement/></ProtectedRoute>}/><Route path="*" element={<Navigate to="/login" replace/>}/></Routes>;}
export default function App(){return <AuthProvider><LessonsProvider><BrowserRouter><AppRoutes/></BrowserRouter></LessonsProvider></AuthProvider>;}
