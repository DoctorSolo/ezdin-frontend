import { useState } from 'react';
import { KeyRound } from 'lucide-react';
import api from '../services/api';
import { Field, Notice } from './OrbitUI';

const MIN_LENGTH = 8;
const empty = { current_password: '', new_password: '', confirm: '' };

export default function ChangePasswordPanel() {
  const [form, setForm] = useState(empty);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState(null);
  const set = (key, value) => setForm(prev => ({ ...prev, [key]: value }));

  async function submit(e) {
    e.preventDefault();
    setNotice(null);
    if (form.new_password.length < MIN_LENGTH) { setNotice({ kind: 'error', text: `A nova senha precisa ter pelo menos ${MIN_LENGTH} caracteres.` }); return; }
    if (form.new_password !== form.confirm) { setNotice({ kind: 'error', text: 'A confirmação não confere com a nova senha.' }); return; }
    if (form.new_password === form.current_password) { setNotice({ kind: 'error', text: 'A nova senha deve ser diferente da atual.' }); return; }
    setBusy(true);
    try {
      const result = await api.changePassword({ current_password: form.current_password, new_password: form.new_password });
      setForm(empty);
      setNotice({ kind: 'success', text: result?.message || 'Senha alterada com sucesso.' });
    } catch (err) {
      setNotice({ kind: 'error', text: err.status === 404 ? 'Troca de senha ainda não disponível no servidor.' : err.message });
    } finally { setBusy(false); }
  }

  const input = (key, label, autoComplete) => (
    <Field label={label}>
      <input type="password" required minLength={key === 'current_password' ? 1 : MIN_LENGTH} maxLength={128} autoComplete={autoComplete}
        value={form[key]} onChange={e => set(key, e.target.value)} disabled={busy} />
    </Field>
  );

  return (
    <article className="panel lesson-panel">
      <div className="panel-heading"><span className="stat-icon cyan"><KeyRound size={21} /></span><div><span className="mono muted">SEGURANÇA</span><h2>Trocar senha</h2></div></div>
      {notice && <Notice kind={notice.kind}>{notice.text}</Notice>}
      <form className="stack" onSubmit={submit}>
        {input('current_password', 'Senha atual', 'current-password')}
        {input('new_password', `Nova senha (mín. ${MIN_LENGTH} caracteres)`, 'new-password')}
        {input('confirm', 'Confirmar nova senha', 'new-password')}
        <button className="btn primary full" disabled={busy}>{busy ? 'Salvando…' : 'Alterar senha'}</button>
      </form>
    </article>
  );
}
