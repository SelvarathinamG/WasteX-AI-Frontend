import { useId } from 'react'

// Local display preference only. Keep the same records and controls mounted.
export default function ViewSwitch({ label, primary, alternate, mobileCards = false, icons: [First, Second] }) {
  const id = useId()
  const cardsFirst = mobileCards && window.matchMedia('(max-width: 700px)').matches
  return (
    <div className="view-switch" role="group" aria-label={label}>
      <label><input type="radio" name={id} defaultChecked={!cardsFirst} /><First size={15} />{primary}</label>
      <label><input type="radio" name={id} defaultChecked={cardsFirst} className="alternate" /><Second size={15} />{alternate}</label>
    </div>
  )
}
