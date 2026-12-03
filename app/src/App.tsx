import { HashRouter, Navigate, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { Clapperboard, Menu as MenuIcon, MessageCircle, Search, User } from 'lucide-react'
import { AppProvider, useApp } from './state/AppContext'
import Login from './pages/Login'
import Explore, { NewReport, NewTopic, TopicDetail } from './pages/Explore'
import Chats, { AddPerson, ChatRoom, NewGroup, PersonProfile } from './pages/Chats'
import Unifor, { NewsDetail } from './pages/Unifor'
import Menu, { Appearance, Buddy, CampusMap, Events, Faq, Language, NotificationSettings, Notifications, Privacy } from './pages/Menu'
import AdminHome, { AdminOnly, Moderation, PublishNews, VerifyReports } from './pages/Admin'
import Profile, { EditProfile } from './pages/Profile'

function TabBar() {
  const { t } = useApp()
  const cls = ({ isActive }: { isActive: boolean }) => `tab ${isActive ? 'active' : ''}`
  return (
    <nav className="tabbar" aria-label="Navegação principal">
      <NavLink to="/explorar" className={cls}><Search size={24} />{t('tabExplore')}</NavLink>
      <NavLink to="/conversas" className={cls}><MessageCircle size={24} />{t('tabChats')}</NavLink>
      <NavLink to="/unifor" className={({ isActive }) => `${cls({ isActive })} tab-center`}>
        <span className="bubble"><Clapperboard size={24} /></span>
        {t('tabUnifor')}
      </NavLink>
      <NavLink to="/menu" className={cls}><MenuIcon size={24} />{t('tabMenu')}</NavLink>
      <NavLink to="/perfil" className={cls}><User size={24} />{t('tabProfile')}</NavLink>
    </nav>
  )
}

function Shell() {
  const { me, toastMsg } = useApp()
  const loc = useLocation()
  if (!me) return <div className="device"><Login /></div>
  // Telas de conversa aberta escondem a barra de abas (padrão WhatsApp)
  const hideTabs = /^\/conversas\/.+/.test(loc.pathname)
  return (
    <div className="device">
      <Routes>
        <Route path="/" element={<Navigate to="/unifor" replace />} />
        <Route path="/explorar" element={<Explore />} />
        <Route path="/explorar/novo" element={<NewTopic />} />
        <Route path="/explorar/relato/novo" element={<NewReport />} />
        <Route path="/explorar/topico/:id" element={<TopicDetail />} />
        <Route path="/conversas" element={<Chats />} />
        <Route path="/conversas/adicionar" element={<AddPerson />} />
        <Route path="/conversas/novo-grupo" element={<NewGroup />} />
        <Route path="/conversas/:id" element={<ChatRoom />} />
        <Route path="/pessoas/:id" element={<PersonProfile />} />
        <Route path="/unifor" element={<Unifor />} />
        <Route path="/unifor/noticia/:id" element={<NewsDetail />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/menu/aparencia" element={<Appearance />} />
        <Route path="/menu/idioma" element={<Language />} />
        <Route path="/menu/privacidade" element={<Privacy />} />
        <Route path="/menu/notificacoes" element={<NotificationSettings />} />
        <Route path="/menu/buddy" element={<Buddy />} />
        <Route path="/menu/eventos" element={<Events />} />
        <Route path="/menu/moderacao" element={<Navigate to="/admin/moderacao" replace />} />
        <Route path="/menu/mapa" element={<CampusMap />} />
        <Route path="/menu/faq" element={<Faq />} />
        {/* Administração do NEI (RF05, RF11, RF23) — restrita ao perfil Gestor NEI */}
        <Route path="/admin" element={<AdminOnly><AdminHome /></AdminOnly>} />
        <Route path="/admin/comunicado" element={<AdminOnly><PublishNews /></AdminOnly>} />
        <Route path="/admin/moderacao" element={<AdminOnly><Moderation /></AdminOnly>} />
        <Route path="/admin/relatos" element={<AdminOnly><VerifyReports /></AdminOnly>} />
        <Route path="/notificacoes" element={<Notifications />} />
        <Route path="/perfil" element={<Profile />} />
        <Route path="/perfil/editar" element={<EditProfile />} />
        <Route path="*" element={<Navigate to="/unifor" replace />} />
      </Routes>
      {!hideTabs && <TabBar />}
      {toastMsg && <div className="toast" role="status">{toastMsg}</div>}
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <Shell />
      </HashRouter>
    </AppProvider>
  )
}
