import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import DashboardPage from './pages/DashboardPage'
import Vessel_listPage from './pages/Vessel_listPage'
import Maintenance_listPage from './pages/Maintenance_listPage'
import Alerts_listPage from './pages/Alerts_listPage'

function App() {
  return (
    <Layout>
      <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/vessels" element={<Vessel_listPage />} />
          <Route path="/maintenance" element={<Maintenance_listPage />} />
          <Route path="/alerts" element={<Alerts_listPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}

export default App
