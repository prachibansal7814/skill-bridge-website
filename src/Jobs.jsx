import { useEffect, useState } from 'react'
import { degrees } from './data'

const allSkills = [...new Set(Object.values(degrees).flatMap((d) => Object.values(d).flat()).map((s) => s.name))].sort()
const samples = [
  { id: 1, company: 'Demo Tech', title: 'Backend intern', type: 'Internship', min: 50, skills: ['Git', 'SQL'] },
  { id: 2, company: 'Sample Studio', title: 'Junior UI designer', type: 'Full-time job', min: 70, skills: ['Figma', 'Prototyping'] },
]

function useSaved(key, start) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? start } catch { return start }
  })
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(value)) } catch {} }, [key, value])
  return [value, setValue]
}

export default function Jobs({ profile, skillState }) {
  const [view, setView] = useState('Student')
  const [jobs, setJobs] = useSaved('sb-jobs', samples)
  const [requests, setRequests] = useSaved('sb-requests', [])
  const [consent, setConsent] = useState(false)
  const blank = { company: '', title: '', type: 'Internship', min: 70, skills: [] }
  const [form, setForm] = useState(blank)

  const credit = (n) => (skillState[n]?.repo ? 1 : [0, 0.3, 0.6][skillState[n]?.level || 0])
  const match = (job) => Math.round((job.skills.reduce((a, n) => a + credit(n), 0) / job.skills.length) * 100)
  // Most BTech and BDes courses run 4 years, the others here 3
  const finalYear = /BTech|BDes/.test(profile.degree) ? 4 : 3
  const isFinal = parseInt(profile.year) >= finalYear

  const apply = (job) => setRequests([...requests, {
    id: Date.now(), jobId: job.id, name: profile.name, degree: profile.degree, year: profile.year, match: match(job), status: 'Waiting',
    proofs: job.skills.map((n) => ({ skill: n, link: skillState[n]?.repo || '' })),
  }])

  function post(e) {
    e.preventDefault()
    if (!form.skills.length) return alert('Choose at least one skill')
    setJobs([...jobs, { ...form, id: Date.now() }])
    setForm(blank)
  }
  const input = (key, label, props) => (
    <label className="field">{label}<input required {...props} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} /></label>
  )

  return (
    <section id="jobs">
      <h2>Jobs and internships</h2>
      <p><small>Demo: companies are made up, and everything stays in this browser.</small></p>
      {['Student', 'Recruiter'].map((v) => <button key={v} onClick={() => setView(v)} aria-pressed={view === v} style={{ marginRight: 8, opacity: view === v ? 1 : 0.5 }}>{v} view</button>)}

      {view === 'Student' ? <>
        <label className="check"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} /> Share my name, degree, year and proof links with recruiters I apply to</label>
        {!profile.name.trim() && <p>Add your name in Your profile to apply.</p>}
        {jobs.filter((j) => j.type === 'Internship' || isFinal).map((job) => {
          const sent = requests.find((r) => r.jobId === job.id && r.name === profile.name)
          const score = match(job)
          return (
            <article key={job.id}>
              <h3>{job.title} at {job.company} <small>({job.type})</small></h3>
              <p>Needs {job.skills.join(', ')}. Your match: <b>{score}%</b> (minimum {job.min}%)</p>
              {sent ? <p><b>Request status: {sent.status}</b></p>
                : <button disabled={score < job.min || !consent || !profile.name.trim()} style={{ opacity: score < job.min || !consent || !profile.name.trim() ? 0.5 : 1 }} onClick={() => apply(job)}>Request interview</button>}
            </article>
          )
        })}
        {!isFinal && <p>Full-time jobs appear in your final year.</p>}
      </> : <>
        <form onSubmit={post}>
          <h3>Post an opening</h3>
          <div className="grid">
            {input('company', 'Company')}{input('title', 'Job title')}
            <label className="field">Type<select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}><option>Internship</option><option>Full-time job</option></select></label>
            {input('min', 'Minimum match %', { type: 'number', min: 0, max: 100 })}
          </div>
          <p>Required skills</p>
          <div className="grid">{allSkills.map((n) => <label key={n}><input type="checkbox" checked={form.skills.includes(n)} onChange={() => setForm({ ...form, skills: form.skills.includes(n) ? form.skills.filter((x) => x !== n) : [...form.skills, n] })} /> {n}</label>)}</div>
          <p><button>Post opening</button></p>
        </form>

        <h3>Interview requests</h3>
        {!requests.length && <p>No requests yet.</p>}
        {requests.map((r) => {
          const job = jobs.find((j) => j.id === r.jobId)
          return (
            <article key={r.id}>
              <h3>{r.name} for {job?.title}</h3>
              <p>{r.degree}, {r.year} year, {r.match}% match</p>
              <ul>{r.proofs.map((p) => <li key={p.skill}>{p.skill}: {p.link ? <a target="_blank" rel="noreferrer" href={p.link.startsWith('http') ? p.link : 'https://github.com/' + p.link}>view project</a> : 'no proof added'}</li>)}</ul>
              <p>Status: <b>{r.status}</b></p>
              {['Shortlisted', 'Not selected'].map((s) => <button key={s} style={{ marginRight: 8 }} onClick={() => setRequests(requests.map((x) => (x.id === r.id ? { ...x, status: s } : x)))}>{s === 'Shortlisted' ? 'Shortlist' : 'Decline'}</button>)}
            </article>
          )
        })}
      </>}
    </section>
  )
}