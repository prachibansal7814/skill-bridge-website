import { useEffect, useState } from 'react'

const statuses = ['Not started', 'Doing', 'Done']

export default function Tracker({ role, skills }) {
  const [data, setData] = useState(() => {
    try { return JSON.parse(localStorage.getItem('sb-tracker')) || {} } catch { return {} }
  })
  useEffect(() => { try { localStorage.setItem('sb-tracker', JSON.stringify(data)) } catch {} }, [data])

  const get = (name) => data[role + '|' + name] || { status: 'Not started', date: '' }
  const set = (name, patch) => setData({ ...data, [role + '|' + name]: { ...get(name), ...patch } })
  const done = skills.filter((s) => get(s.name).status === 'Done').length
  const today = new Date().toLocaleDateString('en-CA') // YYYY-MM-DD in your time zone

  return (
    <section id="tracker">
      <h2>Project tracker</h2>
      <p>{done} of {skills.length} projects done</p>
      <div className="meter"><div style={{ width: (done / skills.length) * 100 + '%' }} /></div>
      {skills.map((s) => {
        const { status, date } = get(s.name)
        return (
          <article key={s.name}>
            <h3>{s.task} <small>({s.name})</small></h3>
            <div className="grid">
              <label className="field">Status
                <select value={status} onChange={(e) => set(s.name, { status: e.target.value })}>{statuses.map((x) => <option key={x}>{x}</option>)}</select>
              </label>
              <label className="field">Target date
                <input type="date" value={date} onChange={(e) => set(s.name, { date: e.target.value })} />
              </label>
            </div>
            {date && date < today && status !== 'Done' && <p><b>Target date has passed. Pick a new date or finish this one.</b></p>}
          </article>
        )
      })}
    </section>
  )
}
