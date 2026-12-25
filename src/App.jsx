import { useEffect, useState } from 'react'
import { degrees, levels, subjects } from './data'
import Learn from './Learn'
import Tracker from './Tracker'
import Jobs from './Jobs'
import Help from './Help'
import Compare from './Compare'
import Resume from './Resume'

function useSaved(key, start) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? start } catch { return start }
  })
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(value)) } catch {} }, [key, value])
  return [value, setValue]
}

const findRepo = (url) => url.trim().match(/^https:\/\/github\.com\/([\w.-]+\/[\w.-]+?)(\.git)?\/?$/)?.[1]

const pages = { home: 'Home', skills: 'My Skills', roadmap: 'Roadmap', jobs: 'Jobs', resume: 'Resume', colleges: 'For Colleges' }
const pageNow = () => (pages[location.hash.slice(1)] ? location.hash.slice(1) : 'home')

export default function App() {
  const [page, setPage] = useState(pageNow)
  useEffect(() => {
    const change = () => { setPage(pageNow()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  const [profile, setProfile] = useSaved('sb-profile-v2', { name: '', degree: 'BTech CSE / IT', year: '1st', role: 'Backend developer' })
  const [skillState, setSkillState] = useSaved('sb-skills', {})
  const [jd, setJd] = useState('')
  const [added, setAdded] = useState([])
  const roles = degrees[profile.degree]
  const skills = roles[profile.role]
  const get = (n) => skillState[n] || { level: 0, link: '', repo: '', msg: '' }
  const set = (n, patch) => setSkillState((all) => ({ ...all, [n]: { level: 0, link: '', repo: '', msg: '', ...all[n], ...patch } }))

  // Weighted match: learning = 30%, project = 60%, verified repo = 100%
  const credit = (n) => (get(n).repo ? 1 : [0, 0.3, 0.6][get(n).level])
  const total = skills.reduce((a, s) => a + s.weight, 0)
  const score = Math.round((skills.reduce((a, s) => a + s.weight * credit(s.name), 0) / total) * 100)
  const gaps = skills.filter((s) => credit(s.name) < 1).sort((a, b) => b.weight * (1 - credit(b.name)) - a.weight * (1 - credit(a.name)))
  let week = 0

  async function verify(name) {
    const link = get(name).link.trim()
    const repo = findRepo(link)
    if (!repo) {
      const ok = /^https:\/\/(?!(www\.)?github\.com)[^\s/]+\.[^\s]+$/.test(link)
      return set(name, ok ? { repo: link, msg: 'Proof link added (content not checked)' } : { repo: '', msg: 'Paste a full https:// link to your work' })
    }
    set(name, { msg: 'Checking…' })
    try {
      const res = await fetch('https://api.github.com/repos/' + repo)
      set(name, res.ok ? { repo, msg: 'Repository found' } : { repo: '', msg: res.status === 404 ? 'No public repository found' : 'GitHub is busy. Try again later.' })
    } catch {
      set(name, { msg: 'Could not reach GitHub. Check your internet.' })
    }
  }

  const all = [...new Map(Object.values(degrees).flatMap((d) => Object.values(d)).flat().map((s) => [s.name, s])).values()]
  const found = all.filter((s) => s.words.some((w) => new RegExp(`\\b${w}s?\\b`, 'i').test(jd)))
  const coverage = 54 + subjects.filter(([n]) => added.includes(n)).reduce((a, [, v]) => a + v, 0)
  const field = (key, label, options) => (
    <label className="field">{label}
      {options
        ? <select value={profile[key]} onChange={(e) => setProfile({ ...profile, [key]: e.target.value })}>{options.map((o) => <option key={o}>{o}</option>)}</select>
        : <input value={profile[key]} onChange={(e) => setProfile({ ...profile, [key]: e.target.value })} />}
    </label>
  )

  return (
    <>
      <nav><strong>SkillBridge</strong>{Object.entries(pages).map(([id, label]) => <a key={id} href={'#' + id} aria-current={page === id ? 'page' : undefined}>{label}</a>)}</nav>
      {page === 'home' && <header>
        <h1>Turn your degree into job-ready skills.</h1>
        <p>{profile.name ? `${profile.name}, your` : 'Your'} match for {profile.role.toLowerCase()} is <b>{score}%</b>.</p>
        <div className="meter"><div style={{ width: score + '%' }} /></div>
      </header>}
      <main data-page={page}>
        <section id="start">
          <h2>How to start</h2>
          <ol>
            <li><a href="#skills">Fill in your profile and skills</a></li>
            <li><a href="#roadmap">Follow your roadmap and build projects</a></li>
            <li><a href="#jobs">Find internships and jobs</a></li>
          </ol>
        </section>
        {page === 'colleges' && profile.degree !== 'BTech CSE / IT' && <section><h2>For colleges</h2><p>The sample simulator covers BTech CSE / IT only. Choose that degree in My Skills to try it.</p></section>}
        <section id="profile">
          <h2>Your profile</h2>
          <div className="grid">
            {field('name', 'Name')}
            <label className="field">Degree
              <select value={profile.degree} onChange={(e) => setProfile({ ...profile, degree: e.target.value, role: Object.keys(degrees[e.target.value])[0] })}>{Object.keys(degrees).map((d) => <option key={d}>{d}</option>)}</select>
            </label>
            {field('year', 'Year', ['1st', '2nd', '3rd', '4th'])}{field('role', 'Target career', Object.keys(roles))}
          </div>
        </section>

        <section id="skills">
          <h2>Your skills</h2>
          <div className="bridge">{skills.map((s) => <div key={s.name} className="plank" style={{ background: `rgba(36,88,166,${credit(s.name)})`, color: credit(s.name) > 0.5 ? '#fff' : 'inherit' }}>{s.name}</div>)}</div>
          {skills.map((s) => (
            <article key={s.name}>
              <h3>{s.name} <small>demand {s.weight}/10</small></h3>
              <div className="grid">
                <select aria-label={s.name + ' level'} value={get(s.name).level} onChange={(e) => set(s.name, { level: +e.target.value })}>{levels.map((l, i) => <option key={l} value={i}>{l}</option>)}</select>
                <input aria-label={s.name + ' proof link'} placeholder="Link to your work (GitHub, Drive, Behance)" value={get(s.name).link} onChange={(e) => set(s.name, { link: e.target.value, repo: '', msg: '' })} />
                <button onClick={() => verify(s.name)}>Add proof</button>
              </div>
              <p role="status">{get(s.name).msg}</p>
            </article>
          ))}
        </section>

        <section id="roadmap">
          <h2>Your roadmap</h2>
          {gaps.length === 0 && <p>Every skill has a proof link. Start applying.</p>}
          <ol>{gaps.map((s) => { const from = week + 1; week += s.weeks; return <li key={s.name}><b>Weeks {from}–{week}, {s.name}:</b> {s.task}</li> })}</ol>
          <button onClick={() => window.print()}>Save report as PDF</button>
        </section>

        <Tracker role={profile.role} skills={skills} />

        <Compare roles={roles} current={profile.role} credit={credit} onPick={(role) => setProfile({ ...profile, role })} />

        <Learn gaps={gaps} />

        <Resume profile={profile} skillState={skillState} />

        <Jobs profile={profile} skillState={skillState} />

        <section id="job">
          <h2>Check a job description</h2>
          <textarea rows="6" aria-label="Job description" placeholder="Paste a job description here" value={jd} onChange={(e) => setJd(e.target.value)} />
          {jd && (found.length
            ? <ul>{found.map((s) => <li key={s.name}>{s.name}: {credit(s.name) === 1 ? 'proven' : credit(s.name) > 0 ? 'in progress' : 'missing'}</li>)}</ul>
            : <p>No known skills found in this text.</p>)}
        </section>

        {profile.degree === 'BTech CSE / IT' && <section id="simulator">
          <h2>Curriculum simulator</h2>
          {subjects.map(([n]) => <label className="check" key={n}><input type="checkbox" checked={added.includes(n)} onChange={() => setAdded(added.includes(n) ? added.filter((a) => a !== n) : [...added, n])} /> Add {n}</label>)}
          <div className="meter"><div style={{ width: coverage + '%' }} /></div>
          <p>Backend coverage: <b>{coverage}%</b> (sample figures)</p>
        </section>}

        <button id="reset" onClick={() => { setSkillState({}); setJd('') }}>Reset my skills</button>
      </main>
      <Help />
      <footer>Built by Prachi Bansal</footer>
    </>
  )
}