import StatsCard from '../components/StatsCard'
import DataTable from '../components/DataTable'

export default function Maintenance_listPage() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Maintenance</h1>
        <p className="text-slate-400">Track maintenance schedules, tasks, and costs</p>
      </div>

      <div key="0" className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Maintenance Management</h1>
          <p className="text-slate-400">Schedule and track vessel maintenance tasks</p>
        </div>
        
      </div>

      <StatsCard key="1" data={[{"id":"pending_maintenance","label":"Pending Tasks","value":"7","icon":"wrench"},{"id":"maintenance_costs","label":"Monthly Costs","value":"$45,200","icon":"dollar-sign"}]} />

      <DataTable key="2" columns={[]} rows={[]} />

      <div key="3" className="card">
        <p className="text-slate-400">Component: cta</p>
      </div>
    </div>
  )
}
