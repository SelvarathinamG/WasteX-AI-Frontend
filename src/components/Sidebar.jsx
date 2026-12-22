import { useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { Recycle, PanelLeftClose, Menu, X } from 'lucide-react'

export default function Sidebar({ items, roleLabel }) {
  const drawer = useRef(null)
  const brand = <div className="brand"><Recycle size={24}/><span>WasteX AI</span></div>
  const links = (
    <nav aria-label="Main navigation">
      {items.map(({ to, label, icon: Icon, end }) => (
        <NavLink key={to} title={label} aria-label={label} to={to} end={end}
          onClick={() => drawer.current?.close()}>
          <Icon size={19} /><span>{label}</span>
        </NavLink>
      ))}
    </nav>
  )
  return (
    <>
      <aside className="rail">
        <div className="rail-head">
          {brand}
          <label className="rail-control" title="Toggle compact navigation">
            <input type="checkbox" aria-label="Compact navigation" />
            <PanelLeftClose size={18} />
          </label>
        </div>
        <p className="rail-label">{roleLabel}</p>
        {links}
        <div className="rail-foot">Waste segregation &amp;<br/>resource recovery</div>
      </aside>
      <div className="mobile-brand">
        <button type="button" aria-label="Open navigation" onClick={() => drawer.current.showModal()}><Menu size={21}/></button>
        {brand}
      </div>
      <dialog className="drawer" aria-label="Navigation" ref={drawer}
        onClick={event => { if (event.target === event.currentTarget) drawer.current.close() }}>
        <div>
          <div className="rail-head">
            {brand}
            <button type="button" aria-label="Close navigation" onClick={() => drawer.current.close()}><X size={20}/></button>
          </div>
          <p className="rail-label">{roleLabel}</p>
          {links}
        </div>
      </dialog>
    </>
  )
}
