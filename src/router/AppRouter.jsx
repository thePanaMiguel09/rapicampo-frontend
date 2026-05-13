import { Routes, Route, Navigate } from 'react-router-dom'
import HomePage      from '../pages/HomePage.jsx'
import SolicitarPage from '../pages/SolicitarPage.jsx'
import RealizarPage  from '../pages/RealizarPage.jsx'

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/"          element={<HomePage />} />
      <Route path="/solicitar" element={<SolicitarPage />} />
      <Route path="/realizar"  element={<RealizarPage />} />
      <Route path="*"          element={<Navigate to="/" replace />} />
    </Routes>
  )
}
