import { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight, BookOpen, CheckCircle2, ChevronLeft, ChevronRight, CircleAlert, Command, Crosshair, Gauge, LayoutDashboard, LogOut, Menu, Orbit, Shield, UserRound, Users, X, Zap, LoaderCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export function Brand() {
  return <Link to="/" className="brand" aria-label="ezDin — início"><span className="brand-mark"><Orbit size={25} strokeWidth={1.8}/></span><span>ez<span className="accent">Din</span><small>FINANCE / ACADEMY</small></span></Link>;
}
export function Eyebrow({children}) { return <div className="eyebrow"><span className="signal-dot"/>{children}</div>; }
export function Notice({children, kind='error'}) { return <div className={`notice ${kind}`} role={kind === 'error' ? 'alert' : 'status'}>{kind === 'success' ? <CheckCircle2 size={20}/> : <CircleAlert size={20}/>}<div>{children}</div></div>; }
export function Loading({children='Sincronizando com o servidor…'}) { return <div className="loading" role="status"><LoaderCircle className="spin" size={26}/><p>{children}</p></div>; }
export function Empty({title, children, action}) { return <div className="empty panel"><Crosshair size={32}/><h3>{title}</h3><p>{children}</p>{action}</div>; }
export function PageTitle({code, title, description, action}) { return <div className="page-title"><div><Eyebrow>{code}</Eyebrow><h1>{title}</h1><p>{description}</p></div>{action}</div>; }
export function Progress({value, label='Progresso da trilha'}) { const percent = Math.min(100,Math.max(0,value || 0)); return <div className="progress" role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}><span style={{width:`${percent}%`}}/></div>; }
export const xp = n => Number(n || 0).toLocaleString('pt-BR');
export function initials(user) { return (user?.name || user?.username || 'E').trim().slice(0,2).toUpperCase(); }
export function Avatar({user}) { return <span className="avatar" aria-hidden="true">{initials(user)}</span>; }
export function Field({label, children}) { return <label className="field"><span>{label}</span>{children}</label>; }
export function Shell({children, section='Central de comando'}) {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  const [mobile,setMobile] = useState(false); const [compact,setCompact] = useState(false); const [error,setError] = useState(''); const [busy,setBusy] = useState(false);
  const links = [{to:'/plataforma',label:'Central de comando',icon:LayoutDashboard},{to:'/perfil',label:'Meu perfil',icon:UserRound}];
  const adminLinks = [{to:'/admin',label:'Criar missões',icon:BookOpen},{to:'/admin/users',label:'Gerenciar usuários',icon:Users}];
  const navItem = ({to,label,icon:Icon}) => <NavLink key={to} to={to} end onClick={()=>setMobile(false)} title={compact?label:undefined} className={({isActive})=>`nav-item ${isActive?'active':''}`}><Icon size={19}/><span>{label}</span></NavLink>;
  async function exit() { setBusy(true); setError(''); try { await logout(); navigate('/login',{replace:true}); } catch(err){setError(err.message);} finally{setBusy(false);} }
  return <div className={`shell ${compact?'compact':''}`}>
    <a href="#main-content" className="skip-link">Ir para o conteúdo</a>
    {mobile && <button className="overlay" aria-label="Fechar menu" onClick={()=>setMobile(false)}/>}
    <aside className={`sidebar ${mobile?'open':''}`}>
      <div className="sidebar-brand"><Brand/><button className="icon-btn mobile-close" aria-label="Fechar menu" onClick={()=>setMobile(false)}><X size={20}/></button></div>
      <div className="workspace"><span className="workspace-icon"><Command size={18}/></span><span><strong>Academia financeira</strong><small>ESTAÇÃO 01</small></span></div>
      <nav aria-label="Navegação principal"><div className="nav-heading">NAVEGAÇÃO</div>{links.map(navItem)}{user?.is_admin && <><div className="nav-heading admin-heading">ADMINISTRAÇÃO</div>{adminLinks.map(navItem)}</>}</nav>
      <div className="sidebar-bottom"><div className="sidebar-note"><Gauge size={19}/><span>Um passo de cada vez.<small>Aprenda. Evolua. Conquiste.</small></span></div><button className="nav-item logout" onClick={exit} disabled={busy}><LogOut size={19}/><span>{busy?'Saindo…':'Sair da conta'}</span></button><button className="nav-item collapse" onClick={()=>setCompact(v=>!v)} aria-label={compact?'Expandir menu':'Recolher menu'}>{compact?<ChevronRight size={19}/>:<ChevronLeft size={19}/>}<span>Recolher menu</span></button></div>
    </aside>
    <div className="shell-body"><header className="topbar"><div className="topbar-title"><button className="icon-btn mobile-menu" aria-label="Abrir menu" aria-expanded={mobile} onClick={()=>setMobile(true)}><Menu size={23}/></button><span className="topbar-path">ezDin <ChevronRight size={13}/></span><span>{section}</span></div><div className="topbar-right"><span className="xp-chip"><Zap size={17} fill="currentColor"/> {xp(user?.points)} XP</span><Link to="/perfil" className="top-profile" aria-label="Meu perfil"><Avatar user={user}/><span>{user?.name || user?.username?.split('@')[0] || 'Perfil'}</span></Link></div></header>
    <main id="main-content" className="main-content">{error&&<Notice>{error}</Notice>}{children}<footer className="footer"><span>ezDin © {new Date().getFullYear()}</span><span>EDUCAÇÃO FINANCEIRA / SEM COMPLICAÇÃO</span></footer></main></div>
  </div>;
}
export function AuthArtwork() {
  return <div className="auth-art" aria-hidden="true"><div className="auth-grid"/><div className="art-label">EZD / LEARNING SYSTEM <span>01—04</span></div><svg className="orbital-svg" viewBox="0 0 520 470" fill="none"><defs><radialGradient id="orbGlow"><stop stopColor="#79fcb5" stopOpacity=".24"/><stop offset="1" stopColor="#79fcb5" stopOpacity="0"/></radialGradient><linearGradient id="orbLine" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#79fcb5"/><stop offset="1" stopColor="#47b5d8"/></linearGradient></defs><circle cx="260" cy="235" r="206" fill="url(#orbGlow)"/><g stroke="#3e695e" strokeOpacity=".6"><circle cx="260" cy="235" r="185" strokeDasharray="2 8"/><circle cx="260" cy="235" r="153"/><circle cx="260" cy="235" r="118" strokeDasharray="6 9"/><path d="M260 24v422M49 235h422" strokeDasharray="3 8"/></g><ellipse cx="260" cy="235" rx="202" ry="76" transform="rotate(-34 260 235)" stroke="#79fcb5" strokeOpacity=".6"/><ellipse cx="260" cy="235" rx="196" ry="65" transform="rotate(42 260 235)" stroke="#47b5d8" strokeOpacity=".5"/><g stroke="url(#orbLine)" strokeWidth="2"><path d="M169 303l47-71 47 24 85-105" strokeLinejoin="round"/><path d="M319 151h29v29"/><circle cx="260" cy="235" r="103" strokeOpacity=".55"/></g><g fill="#79fcb5"><circle cx="169" cy="303" r="5"/><circle cx="216" cy="232" r="5"/><circle cx="263" cy="256" r="5"/><circle cx="348" cy="151" r="6"/><circle cx="413" cy="157" r="4"/><circle cx="110" cy="316" r="4"/></g><g fill="#9db4b2" fontSize="10" fontFamily="monospace"><text x="55" y="96">01 / CONHECIMENTO</text><text x="327" y="392">02 / EVOLUÇÃO</text></g></svg><div className="art-caption"><span className="signal-dot"/> CONHECIMENTO EM ÓRBITA <span className="art-coordinates">23° / 045°</span></div></div>;
}
export function AuthLayout({children}) { return <main className="auth-layout"><section className="auth-visual"><Brand/><div className="auth-intro"><Eyebrow>EDUCAÇÃO FINANCEIRA / NÍVEL 01</Eyebrow><h2>Seu futuro.<br/><span className="accent">Sua trajetória.</span></h2><p>Aprenda a cuidar do seu dinheiro, complete desafios e avance no seu ritmo.</p></div><AuthArtwork/><div className="auth-foot"><span><Shield size={15}/> APRENDA COM SEGURANÇA</span><span>EZD / 01</span></div></section><section className="auth-form-side"><div className="auth-mobile-brand"><Brand/></div><div className="auth-form-inner">{children}</div><div className="auth-side-footer">Aprenda, controle. Fácil assim. <ArrowUpRight size={15}/></div></section></main>; }
