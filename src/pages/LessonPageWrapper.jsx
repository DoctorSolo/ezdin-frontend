import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLessons } from '../contexts/LessonsContext';
import { Loading, Notice, Shell } from '../components/OrbitUI';
import LessonPage from './LessonPage';
export default function LessonPageWrapper(){const {id}=useParams();return <LessonLoader key={id} id={id}/>;}
function LessonLoader({id}){const {getLessonById,lessons}=useLessons();const [detail,setDetail]=useState(null);const [error,setError]=useState('');const [attempt,setAttempt]=useState(0);
 useEffect(()=>{const controller=new AbortController();setError('');setDetail(null);getLessonById(id,controller.signal).then(data=>{if(!controller.signal.aborted)setDetail(data);}).catch(err=>{if(!controller.signal.aborted)setError(err.message);});return()=>controller.abort();},[id,getLessonById,attempt]);
 if(error)return <Shell section="Missão"><Notice>{error}</Notice><div className="button-row"><button className="btn primary" onClick={()=>setAttempt(v=>v+1)}>Tentar novamente</button><Link className="btn secondary" to="/plataforma">Voltar à trilha</Link></div></Shell>;
 if(!detail)return <Shell section="Missão"><Loading>Carregando missão…</Loading></Shell>;
 const current=lessons.find(l=>l.id===detail.id);return <LessonPage key={id} lessonData={current?.is_completed?{...detail,...current}:detail}/>;
}
