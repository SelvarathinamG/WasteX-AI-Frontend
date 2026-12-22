import ViewSwitch from './ViewSwitch'
import { PieChart as Ring, Table2 } from 'lucide-react'
import { PieChart, Pie, Tooltip, ResponsiveContainer, Cell, Legend } from 'recharts'
import { WASTE_TYPES } from '../utils/priority'
import { capitalize } from '../utils/formatting'

const COLORS = { plastic: 'var(--plastic)', paper: 'var(--paper)', metal: 'var(--metal)', organic: 'var(--organic)' }

export default function WasteChart({ bins }) {
  const data = WASTE_TYPES.map((type) => {
    const totalWeight = Object.values(bins || {}).reduce((sum, bin) => sum + (bin.compartments?.[type]?.weight || 0), 0)
    return { name: capitalize(type), weight: Number(totalWeight.toFixed(1)) }
  })

  const animate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  return (
    <div className="chart bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
      <div className="chart-toolbar">
        <p className="text-sm font-semibold text-slate-700 mb-3">Waste by category (current, kg)</p>
        <ViewSwitch label="Waste view" primary="Chart" alternate="Data" icons={[Ring, Table2]} />
      </div>
      <div className="plot">
      <ResponsiveContainer width="100%" height={240}>
        <PieChart>
          <text x="50%" y="46%" className="ring-total" textAnchor="middle" dominantBaseline="middle">
            {data.reduce((total, entry) => total + entry.weight, 0).toLocaleString(undefined, { maximumFractionDigits: 1 })}
          </text>
          <text x="50%" y="55%" className="ring-units" textAnchor="middle">Total kg</text>
          <Pie isAnimationActive={animate} stroke="var(--panel)" data={data} dataKey="weight" nameKey="name" innerRadius="60%" outerRadius="92%" paddingAngle={3} cornerRadius={6} animationDuration={750}>
            {data.map((d) => <Cell key={d.name} fill={COLORS[d.name.toLowerCase()]} />)}
          </Pie>
          <Legend iconType="circle" iconSize={9} wrapperStyle={{ fontSize: 12 }} />
          <Tooltip formatter={(v) => [v + ' kg', 'Weight']} />
        </PieChart>
      </ResponsiveContainer>
      </div>
      <div className="readings">
        <table aria-label="Waste in kilograms">
          <thead><tr><th>Material</th><th>Weight (kg)</th></tr></thead>
          <tbody>{data.map(d => <tr key={d.name}><td>{d.name}</td><td>{d.weight}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  )
}
