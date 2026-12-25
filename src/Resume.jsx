import { useEffect, useState } from 'react'

const short = [['email', 'Email'], ['phone', 'Phone'], ['city', 'City'], ['linkedin', 'LinkedIn link'], ['github', 'GitHub link'],
  ['college', 'College'], ['cgpa', 'CGPA or percentage'], ['class12', 'Class 12: school, year, marks'], ['class10', 'Class 10: school, year, marks']]
// [key, heading]. Write one point per line.
const long = [['about', 'Summary'], ['projects', 'Projects'], ['experience', 'Internships and experience'], ['certificates', 'Certifications'],
  ['achievements', 'Achievements and activities'], ['soft', 'Soft skills'], ['languages', 'Languages']]

export default function Resume({ profile, skillState }) {
  const [info, setInfo] = useState(() => {
    try { return JSON.parse(localStorage.getItem('sb-resume')) || {} } catch { return {} }
  })
  useEffect(() => { try { localStorage.setItem('sb-resume', JSON.stringify(info)) } catch {} }, [info])

  const entries = Object.entries(skillState)
  const used = entries.filter(([, s]) => s.repo || s.level === 2).map(([n]) => n)
  const learning = entries.filter(([, s]) => !s.repo && s.level === 1).map(([n]) => n)
  const proofs = entries.filter(([, s]) => s.repo)

  const section = (key, title) => {
    const lines = (info[key] || '').split('\n').filter((l) => l.trim())
    return lines.length > 0 && <><h3>{title}</h3><ul>{lines.map((l, i) => <li key={i}>{l}</li>)}</ul></>
  }

  return (
    <section id="resume">
      <div className="no-print">
        <h2>Resume builder</h2>
        <div className="grid">{short.map(([key, label]) => (
          <label className="field" key={key}>{label}
            <input value={info[key] || ''} onChange={(e) => setInfo({ ...info, [key]: e.target.value })} />
          </label>
        ))}</div>
        {long.map(([key, label]) => (
          <label className="field" key={key}>{label} (one point per line)
            <textarea rows="3" value={info[key] || ''} onChange={(e) => setInfo({ ...info, [key]: e.target.value })} />
          </label>
        ))}
        <p><small>Your name, degree, year and skills come from My Skills. Empty sections are left out.</small></p>
        <p><button onClick={() => window.print()}>Save resume as PDF</button></p>
        <hr />
      </div>

      <h2>{profile.name || 'Your name'}</h2>
      <p>{[info.email, info.phone, info.city, info.linkedin, info.github].filter(Boolean).join(' | ')}</p>
      {section('about', 'Summary')}
      <h3>Education</h3>
      <p>{profile.degree}, {profile.year} year{info.college && `, ${info.college}`}{info.cgpa && `, ${info.cgpa}`}</p>
      {info.class12 && <p>Class 12: {info.class12}</p>}
      {info.class10 && <p>Class 10: {info.class10}</p>}
      <h3>Career goal</h3>
      <p>{profile.role}</p>
      {used.length > 0 && <><h3>Skills</h3><p>{used.join(', ')}</p></>}
      {learning.length > 0 && <><h3>Currently learning</h3><p>{learning.join(', ')}</p></>}
      {proofs.length > 0 && <><h3>Project links</h3>
        <ul>{proofs.map(([n, s]) => {
          const url = s.repo.startsWith('http') ? s.repo : 'https://github.com/' + s.repo
          return <li key={n}>{n}: <a href={url} target="_blank" rel="noreferrer">{url}</a></li>
        })}</ul></>}
      {long.slice(1).map(([key, label]) => <div key={key}>{section(key, label)}</div>)}
    </section>
  )
}
