import ViewSwitch from './ViewSwitch'
import { ChartColumn, Table2 } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts'
import { WASTE_TYPES } from '../utils/priority'
import { capitalize } from '../utils/formatting'

export default function InventoryChart({ inventory, disposals = {}, title = 'Regional waste inventory (kg)' }) {
  const data = WASTE_TYPES.map((type) => {
    let dispatched = 0
    let remaining = 0
    let disposed = 0
    for (const region of Object.values(inventory || {})) {
      dispatched += region?.[type]?.dispatchedQuantity || 0
      remaining += region?.[type]?.remainingQuantity || 0
    }
    for (const disposal of Object.values(disposals || {})) {
      if (disposal.wasteType === type) disposed += Number(disposal.amount || 0)
    }
    return { name: capitalize(type), Dispatched: Number(dispatched.toFixed(1)), Remaining: Number(remaining.toFixed(1)), Disposed: Number(disposed.toFixed(1)) }
  })

  const animate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return (
    <div className="chart bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
      <div className="chart-toolbar">
        <p className="text-sm font-semibold text-slate-700 mb-3">{title}</p>
        <ViewSwitch label="Inventory view" primary="Chart" alternate="Data" icons={[ChartColumn, Table2]} />
      </div>
      <div className="plot">
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--edge)" />
          <XAxis dataKey="name" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis width={38} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar isAnimationActive={animate} maxBarSize={48} dataKey="Remaining" stackId="a" fill="var(--organic)" radius={[0, 0, 0, 0]} />
          <Bar isAnimationActive={animate} maxBarSize={48} dataKey="Dispatched" stackId="a" fill="var(--paper)" radius={[6, 6, 0, 0]} />
          <Bar isAnimationActive={animate} maxBarSize={48} dataKey="Disposed" stackId="a" fill="var(--metal)" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
      </div>
      <div className="readings">
        <table aria-label="Inventory in kilograms">
          <thead><tr><th>Material</th><th>Remaining (kg)</th><th>Dispatched (kg)</th><th>Disposed (kg)</th></tr></thead>
          <tbody>{data.map(d => <tr key={d.name}><td>{d.name}</td><td>{d.Remaining}</td><td>{d.Dispatched}</td><td>{d.Disposed}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  )
}
