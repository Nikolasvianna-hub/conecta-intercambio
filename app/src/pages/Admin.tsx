import { useState, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { BadgeCheck, ChevronRight, Gavel, Lock, Megaphone } from 'lucide-react'
import { useApp } from '../state/AppContext'
import { Sheet, Stars, TopBar } from '../components/ui'
import { courses, type NewsKind } from '../data/mock'
import type { StringKey } from '../i18n/strings'

// Área de Administração do NEI (RF05, RF11, RF23): só o perfil Gestor NEI (status "staff") enxerga e acessa.

/** Guarda de acesso: interface restrita a gestores (critério do RF11). */
export function AdminOnly({ children }: { children: ReactNode }) {
  const { t, me } = useApp()
  if (me?.status === 'staff') return <>{children}</>
  return (
    <>
      <TopBar title={t('menuAdmin')} />
      <main className="screen">
        <p className="card" style={{ marginTop: 16 }}><Lock size={16} /> {t('adminRestricted')}</p>
      </main>
    </>
  )
}

function AdminLink({ icon, label, hint, count, to }: { icon: ReactNode; label: string; hint: string; count?: number; to: string }) {
  const nav = useNavigate()
  return (
    <button className="list-item" onClick={() => nav(to)}>
      {icon}
      <span className="grow">{label}<small>{hint}</small></span>
      {!!count && <span className="unread">{count}</span>}
      <ChevronRight size={18} className="muted" />
    </button>
  )
}

export default function AdminHome() {
  const { t, reports, myReports, news } = useApp()
  const unverified = myReports.filter((r) => !r.verified).length
  const published = news.filter((n) => n.id.startsWith('adm-')).length
  return (
    <>
      <TopBar title={t('menuAdminPanel')} />
      <main className="screen">
        <p className="card small muted" style={{ marginTop: 16 }}>🛡️ {t('adminIntro')}</p>
        <div className="stats pad" style={{ justifyContent: 'space-around' }}>
          <div><b>{reports.length}</b><span className="small muted">{t('adminPendingReports')}</span></div>
          <div><b>{unverified}</b><span className="small muted">{t('adminUnverified')}</span></div>
          <div><b>{published}</b><span className="small muted">{t('adminPublished')}</span></div>
        </div>
        <div className="list">
          <AdminLink icon={<Megaphone />} label={t('adminPublish')} hint={t('adminPublishHint')} to="/admin/comunicado" />
          <AdminLink icon={<Gavel />} label={t('menuModeration')} hint={t('modJustify')} count={reports.length} to="/admin/moderacao" />
          <AdminLink icon={<BadgeCheck />} label={t('adminVerify')} hint={t('adminVerifyHint')} count={unverified} to="/admin/relatos" />
        </div>
      </main>
    </>
  )
}

const kinds: { id: NewsKind; label: StringKey; emoji: string; color: string }[] = [
  { id: 'calls', label: 'uniforCalls', emoji: '🌍', color: '#1a3fd6' },
  { id: 'faculty', label: 'uniforFaculty', emoji: '👩‍🏫', color: '#8a5cf6' },
  { id: 'events', label: 'uniforEvents', emoji: '🎪', color: '#f08c2e' },
  { id: 'tv', label: 'uniforTv', emoji: '📺', color: '#d94f3d' },
  { id: 'intl', label: 'uniforIntl', emoji: '🤝', color: '#13a8c2' },
]

// RF05 / RF23 — comunicado oficial: entra direto no feed com selo, sem fila de moderação (RN01)
export function PublishNews() {
  const { t, set, toast } = useApp()
  const nav = useNavigate()
  const [title, setTitle] = useState('')
  const [summary, setSummary] = useState('')
  const [body, setBody] = useState('')
  const [kind, setKind] = useState<NewsKind>('calls')
  const [targets, setTargets] = useState<string[]>([])
  const ok = !!title.trim() && !!summary.trim() && !!body.trim()

  const toggle = (c: string) => setTargets((all) => (all.includes(c) ? all.filter((x) => x !== c) : [...all, c]))
  const publish = () => {
    if (!ok) return
    const k = kinds.find((x) => x.id === kind)!
    set('news', (all) => [{
      id: `adm-${crypto.randomUUID()}`, kind, title: title.trim(), summary: summary.trim(), body: body.trim(),
      author: 'NEI Unifor', official: true, time: t('today'), courses: targets.length ? targets : ['*'],
      color: k.color, emoji: k.emoji, likes: 0, comments: 0,
    }, ...all])
    toast(t('newsPublished'))
    nav('/unifor', { replace: true })
  }

  return (
    <>
      <TopBar title={t('adminPublish')} />
      <main className="screen pad">
        <div className="disclaimer"><BadgeCheck size={18} /> <span>{t('adminPublishHint')}</span></div>
        <div className="field">
          <label htmlFor="n-title">{t('newsTitle')}</label>
          <input id="n-title" className="input" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={90} />
        </div>
        <div className="field">
          <label htmlFor="n-summary">{t('newsSummary')}</label>
          <input id="n-summary" className="input" value={summary} onChange={(e) => setSummary(e.target.value)} maxLength={140} />
        </div>
        <div className="field">
          <label htmlFor="n-body">{t('newsBody')}</label>
          <textarea id="n-body" className="input" value={body} onChange={(e) => setBody(e.target.value)} maxLength={2000} />
        </div>
        <div className="field">
          <span className="small" style={{ fontWeight: 600 }}>{t('newsKind')}</span>
          <div className="chips" style={{ padding: 0 }}>
            {kinds.map((k) => (
              <button key={k.id} type="button" className={`chip ${kind === k.id ? 'active' : ''}`} onClick={() => setKind(k.id)}>{k.emoji} {t(k.label)}</button>
            ))}
          </div>
        </div>
        <div className="field">
          <span className="small" style={{ fontWeight: 600 }}>{t('newsCourses')}</span>
          <div className="chips" style={{ padding: 0 }}>
            <button type="button" className={`chip ${targets.length === 0 ? 'active' : ''}`} onClick={() => setTargets([])}>{t('newsAllCourses')}</button>
            {courses.map((c) => (
              <button key={c} type="button" className={`chip ${targets.includes(c) ? 'active' : ''}`} onClick={() => toggle(c)} aria-pressed={targets.includes(c)}>🎓 {c}</button>
            ))}
          </div>
        </div>
        <button className="btn block" disabled={!ok} onClick={publish}>{t('publish')}</button>
      </main>
    </>
  )
}

// RF11 — painel de moderação com justificativa obrigatória e log de auditoria (RNF09)
export function Moderation() {
  const { t, reports, set, auditLog, toast } = useApp()
  const [selected, setSelected] = useState<string | null>(null)
  const [why, setWhy] = useState('')
  const decide = (action: 'keep' | 'remove') => {
    const r = reports.find((x) => x.id === selected)!
    set('auditLog', (log) => [{ at: new Date().toISOString(), action, target: r.target, justification: why }, ...log])
    set('reports', (all) => all.filter((x) => x.id !== selected))
    setSelected(null)
    setWhy('')
    toast(t('modDone'))
  }
  return (
    <>
      <TopBar title={t('menuModeration')} />
      <main className="screen">
        <p className="card small muted" style={{ marginTop: 16 }}>🛡️ {t('modDemoRole')}</p>
        <h2 className="section-title">{t('modQueue')} ({reports.length})</h2>
        {reports.length === 0 && <p className="card">{t('modEmpty')}</p>}
        {reports.map((r) => (
          <button key={r.id} className="card" style={{ display: 'block', width: 'calc(100% - 32px)', textAlign: 'left', border: 0 }} onClick={() => setSelected(r.id)}>
            <b>{r.target}</b>
            <div className="small muted">{t('modReason')}: {t(r.reason)} · {r.by} · {r.time}</div>
          </button>
        ))}
        {auditLog.length > 0 && (
          <>
            <h2 className="section-title">{t('adminAudit')}</h2>
            {auditLog.map((a, i) => (
              <div key={i} className="card small">
                <span className={a.action === 'remove' ? 'pill' : 'pill ok'}>{a.action === 'remove' ? t('modRemove') : t('modKeep')}</span>
                <div style={{ marginTop: 6 }}>{a.target}</div>
                <div className="muted">“{a.justification}” · {new Date(a.at).toLocaleString()}</div>
              </div>
            ))}
          </>
        )}
      </main>
      <Sheet open={!!selected} onClose={() => setSelected(null)} title={t('modQueue')}>
        <p>{reports.find((x) => x.id === selected)?.target}</p>
        <div className="field">
          <label htmlFor="why">{t('modJustify')}</label>
          <textarea id="why" className="input" value={why} onChange={(e) => setWhy(e.target.value)} />
        </div>
        <div className="row">
          <button className="btn ghost grow" disabled={!why.trim()} onClick={() => decide('keep')}>{t('modKeep')}</button>
          <button className="btn danger grow" disabled={!why.trim()} onClick={() => decide('remove')}>{t('modRemove')}</button>
        </div>
      </Sheet>
    </>
  )
}

// RN07 — o NEI confirma o intercâmbio e o relato deixa de aparecer como "não verificado"
export function VerifyReports() {
  const { t, myReports, set, auditLog, toast } = useApp()
  const pending = myReports.filter((r) => !r.verified)
  const confirm = (id: string) => {
    const r = myReports.find((x) => x.id === id)!
    set('myReports', (all) => all.map((x) => (x.id === id ? { ...x, verified: true } : x)))
    set('auditLog', [{ at: new Date().toISOString(), action: 'keep', target: `Relato verificado: ${r.university}`, justification: t('adminConfirm') }, ...auditLog])
    toast(t('adminConfirmed'))
  }
  return (
    <>
      <TopBar title={t('adminVerify')} />
      <main className="screen">
        <p className="card small muted" style={{ marginTop: 16 }}>{t('adminVerifyHint')}</p>
        {pending.length === 0 && <p className="card">{t('adminVerifyEmpty')}</p>}
        {pending.map((r) => (
          <article key={r.id} className="card">
            <b>{r.university}</b>
            <div className="small muted">{r.country}</div>
            <div className="small" style={{ margin: '6px 0' }}><Stars value={r.rating} /> {r.rating} · {r.cost}</div>
            <div className="small">👍 {r.pros}</div>
            <div className="small">👎 {r.cons}</div>
            <button className="btn block" style={{ marginTop: 10 }} onClick={() => confirm(r.id)}><BadgeCheck size={18} /> {t('adminConfirm')}</button>
          </article>
        ))}
      </main>
    </>
  )
}
