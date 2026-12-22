import ViewSwitch from './ViewSwitch'
import { List, LayoutGrid } from 'lucide-react'
import { Trash2 } from 'lucide-react'
import StatusBadge from './StatusBadge'
import { capitalize } from '../utils/formatting'

export default function CollectorTable({ collectors, vehicles, onDelete }) {
  const rows = Object.values(collectors || {})

  if (rows.length === 0) {
    return <EmptyState message="No collectors yet. Create one to assign waste-class jobs." />
  }

  return (
    <section className="directory">
      <ViewSwitch mobileCards label="Directory layout" primary="Table" alternate="Cards" icons={[List, LayoutGrid]} />
      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto shadow-sm">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 text-slate-500 text-xs">
          <tr>
            <Th>Name</Th>
            <Th>Username</Th>
            <Th>Waste class</Th>
            <Th>Vehicle</Th>
            <Th>Status</Th>
            <Th></Th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((c) => (
            <tr key={c.collectorId} className="hover:bg-slate-50/60">
              <Td field="Name" className="font-medium text-slate-700">{c.name}</Td>
              <Td field="Username" className="font-mono text-xs text-slate-500">{c.username}</Td>
              <Td field="Waste class">{capitalize(c.wasteClass)}</Td>
              <Td field="Vehicle" className="font-mono text-xs">{vehicles?.[c.vehicleId]?.vehicleName || c.vehicleId || '—'}</Td>
              <Td field="Status"><StatusBadge status={c.status || 'ACTIVE'} /></Td>
              <Td field="Actions">
                <button aria-label="Delete collector" onClick={() => onDelete?.(c)} className="p-1.5 rounded-md text-wastex-red hover:bg-red-50">
                  <Trash2 size={14} />
                </button>
              </Td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </section>
  )
}

function Th({ children }) {
  return <th className="text-left font-semibold px-4 py-2.5">{children}</th>
}
function Td({ field, children, className = '' }) {
  return <td data-field={field} className={`px-4 py-2.5 ${className}`}>{children}</td>
}
export function EmptyState({ message }) {
  return <div className="bg-white rounded-xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-400">{message}</div>
}
