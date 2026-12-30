import katex from 'katex'
import '../katex.css'
import { methods } from '../data/method'
import { ui } from '../data/ui'
import { useApp } from '../lib/i18n'

const render = (tex: string, displayMode: boolean) => ({ __html: katex.renderToString(tex, { displayMode, throwOnError: false }) })
/** Testo con formule tra $...$ */
function Rich({ text }: { text: string }) {
  return <>{text.split(/\$([^$]+)\$/).map((s, i) => (i % 2 ? <span key={i} dangerouslySetInnerHTML={render(s, false)} /> : s))}</>
}

export default function Method({ id }: { id: string }) {
  const { t } = useApp()
  return (
    <section className="method">
      <h2>{t(ui.method)}</h2>
      <ol>
        {methods[id].map((s, i) => (
          <li key={i}>
            <h3>{t(s.title)}</h3>
            <div>
              <p><Rich text={t(s.body)} /></p>
              {s.eq && <div className="eqs">{s.eq.map((e, j) => <div key={j} className="eq-row">{e.split(/\\qquad|\\quad/).map((part, k) => <div key={k} className="eq-line" dangerouslySetInnerHTML={render(part, true)} />)}</div>)}</div>}
              {s.table && (
                <div className="m-table"><table>
                  <thead><tr>{s.table.head.map((h, j) => <th key={j}>{t(h)}</th>)}</tr></thead>
                  <tbody>{s.table.rows.map((r, j) => <tr key={j} className={s.table!.mark === j ? 'mark' : ''}>{r.map((c, k) => <td key={k}>{typeof c === 'string' ? c : t(c)}</td>)}</tr>)}</tbody>
                </table></div>
              )}
              {s.bars && <dl className="m-bars">{s.bars.map((b, j) => <div key={j}><dt>{t(b.label)}</dt><dd><i style={{ width: `${b.value}%` }} /><span>{b.value}%</span></dd></div>)}</dl>}
              {s.after && <p><Rich text={t(s.after)} /></p>}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
