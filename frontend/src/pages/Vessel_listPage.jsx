import StatsCard from '../components/StatsCard'
import DataTable from '../components/DataTable'

export default function Vessel_listPage() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Fleet Management</h1>
        <p className="text-slate-400">Manage vessel fleet, view status, and track performance</p>
      </div>

      <div key="0" className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Fleet Management</h1>
          <p className="text-slate-400">Monitor and manage your vessel fleet</p>
        </div>
        
      </div>

      <StatsCard key="1" data={[{"id":"total_vessels","label":"Total Vessels","value":"24","icon":"ship"},{"id":"active_vessels","label":"Active Vessels","value":"18","icon":"play-circle"}]} />

      <DataTable key="2" columns={[]} rows={[]} />

      <div key="3" className="card">
        <p className="text-slate-400">Component: cta</p>
      </div>
    </div>
  )
}
