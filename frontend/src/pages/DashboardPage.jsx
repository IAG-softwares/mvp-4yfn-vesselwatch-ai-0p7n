import StatsCard from '../components/StatsCard'
import ChartComponent from '../components/ChartComponent'

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-slate-400">Executive overview of fleet status, key metrics, and critical alerts</p>
      </div>

      <div key="0" className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">VesselWatch AI Dashboard</h1>
          <p className="text-slate-400">Real-time fleet monitoring and analytics</p>
        </div>
        
      </div>

      <StatsCard key="1" data={[{"id":"total_vessels","label":"Total Vessels","value":"24","icon":"ship","trend":"stable"},{"id":"active_vessels","label":"Active Vessels","value":"18","icon":"play-circle","trend":"up"},{"id":"pending_maintenance","label":"Pending Maintenance","value":"7","icon":"wrench","trend":"down"},{"id":"critical_alerts","label":"Critical Alerts","value":"3","icon":"exclamation-triangle","trend":"warning"},{"id":"maintenance_costs","label":"Monthly Maintenance Costs","value":"$45,200","icon":"dollar-sign","trend":"stable"},{"id":"fleet_efficiency","label":"Fleet Efficiency","value":"87%","icon":"chart-line","trend":"up"}]} />

      <div key="2" className="card">
        <p className="text-slate-400">Component: card</p>
      </div>

      <ChartComponent key="3" type="map" title="Fleet Live Map" data={{}} />
    </div>
  )
}
