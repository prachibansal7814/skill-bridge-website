import { useState } from 'react'

const faqs = [
  ['How do I use SkillBridge?', 'Fill in your profile, set your skill levels, add proof links, then follow the roadmap.', 'use start begin help'],
  ['How is my match score calculated?', 'Important skills count more. Learning earns 30% of a skill, Used in a project 60%, and an added proof 100%.', 'score match percentage calculated'],
  ['How do I add project proof?', 'In Your skills, paste a full https:// link and press Add proof. GitHub links are checked to see that the repository exists.', 'proof link github repository project add'],
  ['Why can’t I request an interview?', 'Add your name, tick the sharing box and reach the minimum match shown on the job. Full-time jobs appear only in your final year.', 'interview apply job internship request'],
  ['Is my data saved?', 'It is saved in this browser only. It will not appear on another device.', 'data saved privacy delete'],
  ['Can I pay for a tutor here?', 'Not yet. This site does not take payments.', 'tutor pay paid course price money'],
]

export default function Help() {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const [answer, setAnswer] = useState('')

  function ask(e) {
    e.preventDefault()
    const words = text.toLowerCase().match(/[a-z]{3,}/g) || []
    const points = (f) => words.filter((w) => f[2].split(' ').includes(w)).length
    const best = [...faqs].sort((a, b) => points(b) - points(a))[0]
    setAnswer(points(best) ? best[1] : 'I don’t have an answer for that. Try one of the questions above.')
  }

  return (
    <div style={{ position: 'fixed', right: 16, bottom: 16, zIndex: 10, textAlign: 'right' }}>
      {open && (
        <div style={{ width: 'min(330px, 90vw)', maxHeight: '70vh', overflowY: 'auto', background: '#fff', color: '#14263f', border: '2px solid #14263f', borderRadius: 12, padding: 14, marginBottom: 8, textAlign: 'left' }}>
          <b>Help assistant</b>
          {faqs.map(([q, a]) => <p key={q}><button onClick={() => setAnswer(a)} style={{ background: '#e8f1f8', width: '100%', textAlign: 'left' }}>{q}</button></p>)}
          <form onSubmit={ask}>
            <input aria-label="Your question" placeholder="Type your question" value={text} onChange={(e) => setText(e.target.value)} />
            <p><button>Ask</button></p>
          </form>
          <p role="status">{answer}</p>
        </div>
      )}
      <button onClick={() => setOpen(!open)} aria-expanded={open}>{open ? 'Close' : 'Help'}</button>
    </div>
  )
}
