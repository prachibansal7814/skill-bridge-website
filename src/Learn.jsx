import { useState } from 'react'

const OWNER_SHARE = 0.2 // website keeps 20%, tutor gets 80%
const TUTOR_FORM = '' // paste your Google Form link here

export default function Learn({ gaps }) {
  const [skill, setSkill] = useState('')
  const chosen = gaps.some((g) => g.name === skill) ? skill : gaps[0]?.name
  const plans = [['One doubt session', 299], ['4 week mentorship', 1499], ['Project review', 499]]

  return (
    <section id="learn">
      <h2>Learn what you’re missing</h2>
      {!chosen ? <p>No skill gaps right now.</p> : <>
        <h3>Free videos</h3>
        <ul>{gaps.map((g) => (
          <li key={g.name}><a target="_blank" rel="noreferrer" href={'https://www.youtube.com/results?search_query=' + encodeURIComponent(g.name + ' full course for beginners')}>{g.name} on YouTube</a></li>
        ))}</ul>

        <h3>Paid tutor support</h3>
        <label className="field">Skill
          <select value={chosen} onChange={(e) => setSkill(e.target.value)}>{gaps.map((g) => <option key={g.name}>{g.name}</option>)}</select>
        </label>
        <div className="grid">{plans.map(([title, price]) => (
          <article key={title}>
            <h3>{title}</h3>
            <p><b>₹{price}</b><br /><small>Tutor gets ₹{price - Math.round(price * OWNER_SHARE)}, SkillBridge gets ₹{Math.round(price * OWNER_SHARE)}</small></p>
            {TUTOR_FORM
              ? <a target="_blank" rel="noreferrer" href={TUTOR_FORM}>Request this for {chosen}</a>
              : <p><small>Bookings open soon</small></p>}
          </article>
        ))}</div>
        <p><small>Sample prices. No payment is taken on this site yet.</small></p>
        <p><small>SkillBridge earns a commission from each booking.</small></p>
      </>}
    </section>
  )
}
