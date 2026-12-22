import { useId } from 'react'

// Decorative city panorama. The same geometry follows the active colour scheme.
export default function EcoScene() {
  const id = useId().replaceAll(':', '')
  const paint = name => 'url(#' + id + name + ')'
  return (
    <svg viewBox="0 0 900 300" aria-hidden="true" className="eco-scene">
      <defs>
        <linearGradient id={id+'glass'} x2="0" y2="1">
          <stop stopColor="var(--tower)" /><stop offset="1" stopColor="var(--hill)" />
        </linearGradient>
        <linearGradient id={id+'water'} x2="0" y2="1">
          <stop stopColor="var(--haze)"/><stop offset="1" stopColor="var(--river)"/>
        </linearGradient>
        <pattern id={id+'windows'} width="10" height="11" patternUnits="userSpaceOnUse">
          <path d="M2 3h5v4H2Z" fill="var(--window)" opacity=".7"/>
        </pattern>
        <g id={id+'turbine'} fill="var(--blade)">
          <path d="M-1 0h2l3 127h-8Z" />
          <g className="rotor">
            {[0,120,240].map(angle => <path key={angle} transform={'rotate('+angle+')'} d="M-2 0Q-9 -19 2 -74L4 -17L2 0Z"/>)}
            <circle r="5"/><circle r="2.5" fill="var(--hill)"/>
          </g>
        </g>
        <g id={id+'tree'}>
          <path fill="currentColor" d="M0 -78Q-10 -78 -20 -40Q-29 -10 0 -9Q29 -10 20 -40Q10 -78 0 -78Z"/>
          <path d="M0 -68Q-28 -12 0 -9" fill="#003932" opacity=".17"/>
          <path d="M0 0V-53M0 -22l12 -14M0 -33l-9 -12" stroke="var(--trunk)" fill="none" strokeWidth="2"/>
        </g>
      </defs>
      <g className="stars" fill="#dcfffa">
        {Array.from({length:54},(_,i)=><circle key={i} cx={i*157%895} cy={i*71%133} r={i%4===0?1.6:.8}/>)}
      </g>
      <circle cx="547" cy="100" r="86" opacity=".1" fill="var(--sun)"/>
      <circle cx="547" cy="100" r="68" opacity=".21" fill="var(--sun)"/>
      <circle cx="547" cy="100" r="51" fill="var(--sun)"/>
      <g className="birds" fill="none" stroke="var(--hill)" strokeWidth="3" strokeLinecap="round">
        <path d="M380 63q11 -1 16 7q3 -11 14 -13m13 -23q8 -1 13 6q1 -8 11 -10m-17 52q8 0 12 5q4 -8 11 -8"/>
      </g>
      <path fill="var(--haze)" d="M0 181Q80 86 227 149T452 147Q558 75 666 124T900 83V300H0Z"/>
      <path fill="var(--ridge)" d="M0 165Q99 112 194 161T390 163T607 177Q758 184 900 107V300H0Z"/>
      <g fill="var(--tower)" opacity=".6">
        {Array.from({length:17},(_,i)=><rect key={i} x={454+i*27} y={118+i*41%55} width={18+i%4*4} height="90"/>)}
      </g>
      <g>
        {[[582,131,33],[615,91,43],[663,124,36],[695,52,49],[737,94,32],[771,76,44],[810,131,41],[861,98,27]].map(([x,y,w])=>
          <g key={x} transform={'translate('+x+' '+y+')'}>
            <path d={'M0 0L'+w+' -10V160H0Z'} fill={paint('glass')}/>
            <rect x="0" width={w} height="140" fill={paint('windows')}/>
            <rect x={w*.68} y="-5" width={w*.32} height="141" fill="var(--hill)" opacity=".48"/>
            <path d={'M-2 0L'+(w+1)+' -10'} stroke="var(--blade)" strokeWidth="3"/>
          </g>)}
      </g>
      <use href={'#'+id+'turbine'} transform="translate(198 92)" />
      <use href={'#'+id+'turbine'} transform="translate(302 133) scale(.66)" />
      <path fill="var(--hill)" d="M0 144Q142 139 282 190T574 195Q702 157 900 186V300H0Z"/>
      <path fill={paint('water')} d="M257 207H900V300H72Z"/>
      <path d="M361 218h183m96 2h99m-229 11h84m-170 8h72m-20 8h-87m230 -7h124" stroke="var(--window)" strokeWidth="2" opacity=".6"/>
      <g fill="none" stroke="var(--trunk)">
        <path d="M342 201H812M438 220V151M600 219V151" strokeWidth="5"/>
        <path d="M351 201L438 157Q519 228 600 157L696 201M438 173L393 200M438 175l39 26M600 174l-42 27M600 174l42 27" strokeWidth="2.5"/>
      </g>
      <path fill="var(--grass)" d="M0 166Q115 164 317 218L462 257L0 292ZM562 270Q794 177 900 188V300H540Z" />
      {[[34,217,1],[91,209,.8],[129,216,.6],[244,232,.69],[273,236,.49],[320,248,.76],[767,228,.6],[797,234,.96],[830,223,.69],[870,217,1.32]].map(([x,y,s],i)=>
        <use key={x} href={'#'+id+'tree'} transform={'translate('+x+' '+y+') scale('+s+')'} color={i%2?'var(--forest)':'var(--leaf)'}/>)}
      <path d="M0 203Q139 196 349 249T900 212V300H0Z" fill="var(--forest)"/>
      <path fill="var(--road)" d="M0 247H900V281H0Z"/>
      <path d="M0 250H900M0 278H900" stroke="#b9dec6" opacity=".6" strokeWidth="2"/>
      <path d="M0 269H900" stroke="#fff" opacity=".55" strokeWidth="2" strokeDasharray="26 21"/>
      <g className="eco-truck">
        <ellipse cx="604" cy="261" rx="86" ry="5" fill="#000" opacity=".24"/>
        <path d="M536 244l16 -52h87v55Z" fill="#72cd83"/>
        <path d="M542 233l12 -36h80v36Z" fill="#21835e"/>
        <path d="M548 201l-12 32m30 -33l-8 31m63 -30v29" stroke="#68bf82" strokeWidth="4"/>
        <path d="M581 212l6 -10h6l6 10m4 3l6 10h-14m-7 0h-15l6 -10" fill="none" stroke="white" strokeWidth="3.5" strokeLinejoin="round"/>
        <path d="M594 212h6l1 -6m-1 15l-5 4 5 4m-27 -13l6 -2 2 6" stroke="white" strokeWidth="3" fill="none"/>
        <path d="M641 207h24l14 19v22h-38Z" fill="#ecfff2"/>
        <path d="M647 211h16l10 15h-26Z" fill="#16464a"/>
        <path d="M625 241h55v9H535v-9Z" fill="#0a3638"/>
        <path d="M673 236h7" stroke="#ffdc87" strokeWidth="4"/>
        {[556,581,660].map(x=><g key={x}><circle cx={x} cy="249" r="12" fill="#092c33"/><circle cx={x} cy="249" r="6" fill="#abccc9"/><circle cx={x} cy="249" r="3" fill="#31525c"/></g>)}
      </g>
      <path d="M0 225Q126 220 222 259T612 290Q769 293 900 243V300H0Z" fill="var(--leaf)"/>
      <path d="M0 250Q155 249 287 300H0ZM692 300Q818 247 900 255V300Z" fill="var(--forest)"/>
    </svg>
  )
}
