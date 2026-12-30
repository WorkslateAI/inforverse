import { useEffect, useId, useRef } from 'react'
import gsap from 'gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'

type Coordinate = readonly [number, number]

const northAmerica: Coordinate[] = [
  [-168,72],[-154,71],[-145,69],[-139,69],[-141,61],[-133,59],[-130,54],
  [-126,51],[-124,48],[-124,42],[-121,37],[-117,32],[-114,29],[-111,24],
  [-109,23],[-111,29],[-114,32],[-108,31],[-106,28],[-103,25],[-100,22],
  [-97,19],[-94,18],[-91,18],[-88,16],[-86,15],[-84,11],[-82,9],[-79,9],
  [-77,8],[-78,10],[-82,11],[-83,15],[-87,16],[-87,21],[-90,21],[-91,19],
  [-95,19],[-97,23],[-97,26],[-94,29],[-90,29],[-88,30],[-85,30],[-82,27],
  [-81,25],[-80,27],[-81,31],[-78,34],[-76,36],[-75,39],[-72,41],[-70,43],
  [-67,45],[-64,45],[-60,47],[-64,49],[-67,48],[-70,47],[-65,50],[-59,51],
  [-56,53],[-61,57],[-65,60],[-70,60],[-77,63],[-79,59],[-82,56],[-88,56],
  [-92,59],[-94,63],[-89,66],[-85,69],[-89,72],[-97,73],[-105,70],[-112,69],
  [-120,70],[-128,70],[-139,70],[-149,72],[-157,71],[-168,72],
]
const southAmerica: Coordinate[] = [
  [-81,12],[-76,11],[-73,11],[-71,12],[-67,10],[-63,10],[-60,8],[-57,6],
  [-53,4],[-51,1],[-49,-1],[-45,-2],[-40,-3],[-35,-6],[-35,-10],[-38,-14],
  [-40,-19],[-43,-23],[-47,-25],[-49,-29],[-53,-33],[-57,-36],[-61,-39],
  [-64,-43],[-67,-48],[-69,-51],[-68,-54],[-72,-54],[-75,-49],[-74,-44],
  [-73,-39],[-72,-34],[-71,-29],[-70,-23],[-73,-17],[-76,-12],[-79,-8],
  [-81,-4],[-80,0],[-78,3],[-77,7],[-81,12],
]
const greenland: Coordinate[] = [
  [-53,60],[-46,61],[-42,65],[-39,69],[-30,72],[-23,76],[-20,80],
  [-30,83],[-46,83],[-58,80],[-64,76],[-60,71],[-54,67],[-53,60],
]
const europeAfrica: Coordinate[] = [
  [-10,36],[-10,43],[-3,44],[1,49],[8,54],[6,58],[12,63],[18,70],[30,71],
  [35,65],[30,60],[28,54],[40,49],[40,40],[35,36],[33,31],[35,28],[43,12],
  [51,11],[44,0],[40,-10],[35,-19],[31,-29],[20,-35],[16,-29],[12,-18],
  [13,-5],[9,4],[1,5],[-5,5],[-12,9],[-17,15],[-17,23],[-12,29],[-10,36],
]
const islands: Coordinate[][] = [
  [[-84,22],[-80,23],[-76,21],[-74,20],[-79,21],[-84,22]],
  [[-74,20],[-70,20],[-68,18],[-73,18],[-74,20]],
  [[-66,19],[-65,18],[-67,18],[-66,19]],
  [[-82,25],[-79,26],[-77,25],[-79,24],[-82,25]],
  [[-80,73],[-74,76],[-66,77],[-64,73],[-70,69],[-76,68],[-80,73]],
  [[-112,75],[-102,78],[-95,77],[-98,73],[-108,73],[-112,75]],
  [[-95,79],[-85,82],[-76,81],[-82,77],[-92,77],[-95,79]],
]

function project([longitude, latitude]: Coordinate) {
  const lon = (longitude + 65) * Math.PI / 180
  const lat = latitude * Math.PI / 180
  const tilt = -5 * Math.PI / 180
  const x = 330 * Math.cos(lat) * Math.sin(lon)
  const y = -330 * (Math.cos(tilt) * Math.sin(lat) - Math.sin(tilt) * Math.cos(lat) * Math.cos(lon))
  const rotation = -22 * Math.PI / 180
  return {
    x: 430 + x * Math.cos(rotation) - y * Math.sin(rotation),
    y: 430 + x * Math.sin(rotation) + y * Math.cos(rotation),
    visible: Math.sin(tilt) * Math.sin(lat) + Math.cos(tilt) * Math.cos(lat) * Math.cos(lon) > 0,
  }
}

function landPath(coordinates: Coordinate[]) {
  return coordinates.map((point, index) => {
    const { x, y } = project(point)
    return `${index ? 'L' : 'M'}${x.toFixed(2)},${y.toFixed(2)}`
  }).join(' ') + 'Z'
}

const lands = [northAmerica, southAmerica, greenland, europeAfrica, ...islands]
const paths = lands.map(landPath)
const cityCenters: Coordinate[] = [
  [-74,41],[-78,39],[-83,42],[-88,42],[-84,34],[-80,27],[-96,33],[-95,30],
  [-98,39],[-105,40],[-112,34],[-118,34],[-122,38],[-122,47],[-99,20],[-103,21],
  [-90,15],[-75,46],[-70,47],[-79,44],[-123,49],[-66,18],[-74,5],[-67,10],
  [-77,-12],[-47,-23],[-43,-22],[-58,-34],[-70,-33],[-38,-13],[-60,-3],[-51,-30],
]
const cityLights = cityCenters.flatMap((center, cluster) => Array.from({ length: 24 }, (_, index) => {
  const angle = index * 2.399963 + cluster
  const spread = Math.sqrt((index + 1) / 24)
  const point = project([center[0] + Math.cos(angle) * spread * 4, center[1] + Math.sin(angle) * spread * 2.6])
  return { ...point, radius: index % 7 === 0 ? 1.1 : .35 + (index % 4) * .13, opacity: .35 + (index % 6) * .1 }
})).filter((point) => point.visible)
const routes = [
  'M53 227 Q80 107 217 243',
  'M109 176 Q133 34 310 147',
  'M152 135 Q204 12 310 147',
  'M183 150 Q230 -9 418 142',
  'M217 243 Q276 106 418 142',
  'M217 243 Q410 14 548 115',
  'M310 147 Q467 -3 548 115',
  'M217 243 Q374 140 556 238',
  'M68 373 Q206 129 310 289',
  'M310 289 Q415 182 505 324',
  'M217 243 Q353 281 505 324',
  'M217 243 Q163 413 259 445',
  'M259 445 Q399 328 505 324',
  'M310 289 Q525 309 501 451',
]
const nodes = [[53,227],[109,176],[152,135],[183,150],[217,243],[310,147],[418,142],[548,115],[68,373],[310,289],[505,324],[259,445],[501,451]]

export default function ConnectedWorldVisual() {
  const id = useId().replace(/:/g, '')
  const ref = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const key = (name: string) => `${id}-${name}`
  const url = (name: string) => `url(#${key(name)})`

  useEffect(() => {
    if (reducedMotion || !ref.current) return
    const context = gsap.context(() => {
      gsap.fromTo('.network-route', { strokeDashoffset: 1, opacity: .45 }, {
        strokeDashoffset: 0, opacity: 1, duration: 2.8, stagger: .15,
        ease: 'power1.inOut', repeat: -1, repeatDelay: 5,
      })
      gsap.to('.network-node-halo', { opacity: .35, scale: 1.35, transformOrigin: 'center', duration: 2.4, stagger: .13, repeat: -1, yoyo: true, ease: 'sine.inOut' })
    }, ref)
    return () => context.revert()
  }, [reducedMotion])

  return (
    <div ref={ref} className="connected-world-visual" data-subject="Connected world network globe" aria-hidden="true">
      <svg viewBox="0 0 650 530" fill="none" focusable="false" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id={key('ocean')} cx="38%" cy="16%" r="85%">
            <stop stopColor="#186b9c" /><stop offset=".32" stopColor="#073557" />
            <stop offset=".72" stopColor="#03172c" /><stop offset="1" stopColor="#010c1a" />
          </radialGradient>
          <linearGradient id={key('land')} x1="150" y1="120" x2="460" y2="480" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3476a3" /><stop offset=".45" stopColor="#204c6d" /><stop offset="1" stopColor="#0b2237" />
          </linearGradient>
          <radialGradient id={key('shade')} cx="42%" cy="0%" r="100%">
            <stop stopColor="#139dd4" stopOpacity=".1" /><stop offset=".45" stopColor="#010b1b" stopOpacity="0" />
            <stop offset="1" stopColor="#000713" stopOpacity=".92" />
          </radialGradient>
          <linearGradient id={key('rim')} x1="100" y1="390" x2="465" y2="100" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1685b7" stopOpacity="0" /><stop offset=".58" stopColor="#43cfff" />
            <stop offset=".86" stopColor="#d2fbff" /><stop offset="1" stopColor="#44cfff" />
          </linearGradient>
          <filter id={key('atmosphere')} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
          <filter id={key('glow')} x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="2.4" /><feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <clipPath id={key('sphere')}><circle cx="430" cy="430" r="330" /></clipPath>
          <clipPath id={key('land-clip')}>{paths.map((d, index) => <path key={index} d={d} />)}</clipPath>
        </defs>
        <g opacity=".5" fill="#88d8ff">
          {Array.from({ length: 70 }, (_, index) => <circle key={index} cx={60 + (index * 137.51) % 580} cy={20 + (index * 73.31) % 430} r={index % 9 === 0 ? .9 : .4} opacity={.15 + (index % 5) * .1} />)}
        </g>
        <circle cx="430" cy="430" r="331" stroke="#1caff4" strokeWidth="20" opacity=".65" filter={url('atmosphere')} />
        <circle cx="430" cy="430" r="330" fill={url('ocean')} />
        <g clipPath={url('sphere')}>
          {paths.map((d, index) => <path key={index} data-land={index === 0 ? 'north-america' : index === 1 ? 'south-america' : undefined} d={d} fill={url('land')} stroke="#6ab2d4" strokeOpacity=".3" strokeWidth=".7" strokeLinejoin="round" />)}
          <g clipPath={url('land-clip')} stroke="#81b9d3" strokeWidth=".5" opacity=".2">
            {Array.from({ length: 24 }, (_, index) => <path key={index} d={`M100 ${140 + index * 15} Q300 ${110 + index * 17} 620 ${200 + index * 14}`} />)}
          </g>
          <circle cx="430" cy="430" r="330" fill={url('shade')} />
          <g clipPath={url('land-clip')} fill="#fbd6a2">
            {cityLights.map((point, index) => <circle className="city-light" key={index} cx={point.x} cy={point.y} r={point.radius} opacity={point.opacity} />)}
          </g>
          <g clipPath={url('land-clip')} fill="#fff0d0" filter={url('glow')}>
            {cityCenters.map((point, index) => { const p = project(point); return p.visible ? <circle key={index} cx={p.x} cy={p.y} r="1.25" opacity=".85" /> : null })}
          </g>
        </g>
        <circle cx="430" cy="430" r="330" stroke={url('rim')} strokeWidth="3" />
        <path d="M102 397 A330 330 0 0 1 650 184" stroke="#b5f3ff" strokeWidth="1.3" opacity=".7" />
        <g stroke="#2cb8f1" strokeWidth="2" opacity=".35" filter={url('glow')}>
          {routes.map((d, index) => <path key={index} d={d} />)}
        </g>
        <g stroke="#8ee4ff" strokeWidth="1.05" strokeLinecap="round">
          {routes.map((d, index) => <path className="network-route" key={index} d={d} pathLength="1" strokeDasharray="1" strokeDashoffset="0" opacity={index % 3 === 0 ? .95 : .65} />)}
        </g>
        {nodes.map(([x, y], index) => <g key={index}>
          <circle className="network-node-halo" cx={x} cy={y} r={index % 4 === 0 ? 7 : 4.5} fill={index % 4 === 0 ? '#ffcaa4' : '#36ceff'} opacity=".65" filter={url('glow')} />
          <circle cx={x} cy={y} r={index % 4 === 0 ? 2.8 : 2} fill="#f2fcff" />
        </g>)}
      </svg>
    </div>
  )
}
