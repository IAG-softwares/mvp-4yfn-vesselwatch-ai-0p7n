import StatsCard from '../components/StatsCard'
import DataTable from '../components/DataTable'
import ChartComponent from '../components/ChartComponent'

export default function Alerts_listPage() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Alerts & Monitoring</h1>
        <p className="text-slate-400">Monitor alerts, incidents, and system notifications</p>
      </div>

      <div key="0" className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Alerts & Monitoring</h1>
          <p className="text-slate-400">Real-time alerts and system monitoring</p>
        </div>
        
      </div>

      <StatsCard key="1" data={[{"id":"critical_alerts","label":"Critical Alerts","value":"3","icon":"exclamation-triangle"}]} />

      <DataTable key="2" columns={[]} rows={[]} />

      <ChartComponent key="3" type="line" title="Alert Trends" data={{}} />
    </div>
  )
}
