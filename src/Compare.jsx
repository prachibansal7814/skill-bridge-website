export default function Compare({ roles, current, credit, onPick }) {
  const list = Object.entries(roles)
    .map(([name, skills]) => {
      const total = skills.reduce((a, s) => a + s.weight, 0)
      const score = Math.round((skills.reduce((a, s) => a + s.weight * credit(s.name), 0) / total) * 100)
      return { name, score }
    })
    .sort((a, b) => b.score - a.score)

  return (
    <section id="compare">
      <h2>Compare careers</h2>
      <p>Your match for each career in your degree.</p>
      {list.map(({ name, score }) => (
        <article key={name}>
          <h3>{name}: {score}%</h3>
          <div className="meter"><div style={{ width: score + '%' }} /></div>
          {name === current ? <p>Your target career</p> : <button onClick={() => onPick(name)}>Make this my target</button>}
        </article>
      ))}
    </section>
  )
}
