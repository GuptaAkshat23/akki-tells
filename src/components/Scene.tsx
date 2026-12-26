// The dusk landscape behind the site name. Drawn in a 1600x900 box and anchored
// to the bottom, so a short header shows the trees and the house up close.

const STARS = [
  [90, 210, 1.6], [190, 120, 2.2], [262, 300, 1.4], [350, 64, 1.6], [420, 236, 2],
  [505, 150, 1.4], [610, 60, 2.2], [735, 130, 1.8],
  [848, 70, 1.6], [905, 200, 2.2], [1000, 120, 1.5], [1130, 90, 2],
  [1190, 250, 1.5], [1262, 150, 1.8], [1330, 320, 1.4], [1390, 70, 2.2], [1450, 230, 1.6],
  [1530, 130, 1.8], [1565, 310, 1.4],
]

// x, base y, height
const FAR_TREES = [
  [40, 716, 58], [78, 712, 74], [112, 712, 52], [330, 716, 60], [366, 720, 80], [398, 724, 56],
  [640, 738, 58], [672, 736, 76], [1180, 700, 60], [1214, 696, 82], [1250, 694, 62], [1500, 684, 72],
  [1536, 682, 56],
]
const NEAR_TREES = [
  [150, 838, 150], [214, 842, 196], [276, 846, 132], [520, 846, 118], [566, 844, 168],
  [806, 826, 128], [1088, 806, 176], [1140, 806, 128], [1376, 822, 190], [1436, 828, 140], [1580, 836, 172],
]

// A conifer: three overlapping tiers with drooping edges.
function tree([x, y, h]: number[]): string {
  const tier = (top: number, bottom: number, w: number) => {
    const t = y - h * top
    const b = y - h * bottom
    return `M${x} ${t}Q${x + w * 0.3} ${b - h * 0.12} ${x + w} ${b}Q${x} ${b + h * 0.05} ${x - w} ${b}Q${x - w * 0.3} ${b - h * 0.12} ${x} ${t}Z`
  }
  return (
    tier(1, 0.62, h * 0.13) + tier(0.8, 0.34, h * 0.2) + tier(0.58, 0.06, h * 0.27) +
    `M${x - 3} ${y - h * 0.1}h6v${h * 0.16}h-6Z`
  )
}

export default function Scene() {
  return (
    <svg className="scene" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#22223b" />
          <stop offset="0.42" stopColor="#4a4e69" />
          <stop offset="0.66" stopColor="#9a8c98" />
          <stop offset="0.78" stopColor="#c9ada7" />
        </linearGradient>
        <linearGradient id="near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#22223b" />
          <stop offset="1" stopColor="#151526" />
        </linearGradient>
        <radialGradient id="halo">
          <stop offset="0.2" stopColor="#f2e9e4" stopOpacity="0.32" />
          <stop offset="1" stopColor="#f2e9e4" stopOpacity="0" />
        </radialGradient>
        <clipPath id="disc"><circle cx="1010" cy="350" r="62" /></clipPath>
      </defs>

      <rect width="1600" height="900" fill="url(#sky)" />
      <g fill="#f2e9e4">
        {STARS.map(([x, y, r], i) => (
          <circle key={x} cx={x} cy={y} r={r} className={i % 4 === 1 ? 'star' : undefined} style={{ animationDelay: `${i * 0.7}s` }} />
        ))}
      </g>

      <circle cx="1010" cy="350" r="190" fill="url(#halo)" />
      <circle cx="1010" cy="350" r="62" fill="#f2e9e4" />
      <g clipPath="url(#disc)" fill="#c9ada7">
        <path d="M948 288h124v124h-124ZM1026 276a72 72 0 1 0 0 144a72 72 0 1 0 0-144Z" fillRule="evenodd" opacity="0.55" />
        <ellipse cx="1030" cy="334" rx="13" ry="10" opacity="0.5" />
        <ellipse cx="1002" cy="372" rx="9" ry="7" opacity="0.5" />
        <circle cx="1040" cy="372" r="5" opacity="0.5" />
      </g>

      {/* mountains, with their left faces in shade */}
      <path d="M0 640L130 540L220 588L400 452L520 556L610 510L760 628L900 560L1040 640L1230 486L1330 566L1440 500L1600 610V900H0Z" fill="#8a7e8f" />
      <path d="M400 452L0 760H470L430 640L452 560ZM1230 486L980 740H1290L1226 650L1262 570ZM1440 500L1330 566L1350 700H1470L1430 610Z" fill="#756c82" />
      <path d="M0 690C160 610 300 640 450 668S760 640 900 672S1240 596 1400 612S1540 640 1600 626V900H0Z" fill="#5f5d76" />

      <path d="M0 724C140 690 300 712 440 730S700 752 860 728S1180 690 1330 696S1520 672 1600 680V900H0Z" fill="#4a4e69" />
      <path d={FAR_TREES.map(tree).join('')} fill="#4a4e69" />

      <path d="M0 830C200 826 330 862 520 840S820 830 960 806S1260 796 1400 824S1540 838 1600 830V900H0Z" fill="url(#near)" />
      <path d={NEAR_TREES.map(tree).join('')} fill="#22223b" />

      {/* the house, with someone still up */}
      <g>
        <path d="M996 716h18v46h-18Z" fill="#1b1b30" />
        <path d="M1005 708C996 690 1016 682 1006 662S1018 636 1010 618" className="smoke" />
        <path d="M912 756h112v62h-112Z" fill="#22223b" />
        <path d="M898 762L930 718H1008L1038 762Z" fill="#151526" />
        <path d="M930 718H1008L1011 722H927Z" fill="#9a8c98" />
        <path d="M932 776h30v26h-30Z" fill="#f2e9e4" />
        <path d="M946 776h2v26h-2ZM932 788h30v2h-30Z" fill="#22223b" />
        <path d="M986 774h20v44h-20Z" fill="#151526" />
        <path d="M932 812h30l22 44h-78Z" fill="#c9ada7" opacity="0.16" />
      </g>

      <path d="M0 872C260 850 480 884 760 864S1300 848 1600 868V901H0Z" fill="#151526" />
    </svg>
  )
}
