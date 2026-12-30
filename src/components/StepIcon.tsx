/** Disegni del processo: 0 tessuto, 1 reattore, 2 filtro, 3 colonna, 4 granuli, 5 filo */
export default function StepIcon({ n }: { n: number }) {
  return (
    <svg className="step-icon" viewBox="0 0 120 80" aria-hidden="true">
      {n === 0 && Array.from({ length: 5 }, (_, i) => <path key={i} d={`M10 ${16 + i * 12}q12.5 ${i % 2 ? 10 : -10} 25 0t25 0t25 0t25 0`} fill="none" stroke={`var(--r${i + 2})`} strokeWidth="6" />)}
      {n === 1 && <><path d="M36 10V56Q36 72 60 72T84 56V10" fill="var(--r2)" stroke="var(--r6)" strokeWidth="4" /><path d="M38 30H82V56Q82 70 60 70T38 56Z" fill="var(--r4)" /><path d="M60 4V54M46 50L74 58M46 58L74 50" stroke="var(--r6)" strokeWidth="5" /></>}
      {n === 2 && <><path d="M30 8H90V46L66 64V76H54V64L30 46Z" fill="var(--r2)" stroke="var(--r6)" strokeWidth="4" />{Array.from({ length: 14 }, (_, i) => <circle key={i} cx={39 + (i % 7) * 7} cy={34 + ((i / 7) | 0) * 8} r="3.4" fill="var(--r5)" />)}</>}
      {n === 3 && <><rect x="46" y="6" width="28" height="68" rx="14" fill="var(--r2)" stroke="var(--r6)" strokeWidth="4" />{[22, 32, 42, 52].map((y, i) => <path key={y} d={`M48 ${y}H72`} stroke={`var(--r${i + 3})`} strokeWidth="5" />)}<path d="M74 16H104M74 64H104M16 40H46" stroke="var(--r6)" strokeWidth="4" /></>}
      {n === 4 && [[60, 18], [47, 36], [73, 36], [34, 54], [60, 54], [86, 54], [21, 70], [47, 70], [73, 70], [99, 70]].map(([x, y], i) => <rect key={i} x={x - 10} y={y - 7} width="20" height="13" rx="6" transform={`rotate(${[8, -14, 20, -6, 12, -18, 5, -9, 15, -4][i]} ${x} ${y})`} fill={`var(--r${[2, 3, 4, 3, 5, 2, 4, 2, 3, 4][i]})`} stroke="var(--r6)" strokeWidth="2.5" />)}
      {n === 5 && <><path d="M38 8H82V18H38ZM38 62H82V72H38Z" fill="var(--r2)" stroke="var(--r6)" strokeWidth="4" /><rect x="42" y="18" width="36" height="44" fill="var(--r3)" />{[23, 30, 37, 44, 51, 58].map((y, i) => <path key={y} d={`M41 ${y}L79 ${y - 3}`} stroke={i % 2 ? 'var(--r5)' : 'var(--r4)'} strokeWidth="5" strokeLinecap="round" />)}<path d="M79 55Q104 52 98 66T114 74" fill="none" stroke="var(--r5)" strokeWidth="4" strokeLinecap="round" /></>}
    </svg>
  )
}
