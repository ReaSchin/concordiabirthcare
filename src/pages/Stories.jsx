import { Link } from 'react-router-dom'
import { PageHero } from '../components/Section.jsx'

const STORIES = [
  { who: 'Maren & Theo', when: 'Spring 2026', text: 'Our daughter arrived in the bathtub at dawn while our doula sang the same lullaby my grandmother sang to me. I didn’t know she knew it. She’d asked my mom.' },
  { who: 'Priya D.', when: 'Winter 2025', text: 'I was terrified of the pain. What I got instead was a rhythm: breathe, hum, sway, rest. It was still hard, but it was never chaos.' },
  { who: 'Jonah & Elise', when: 'Autumn 2025', text: 'As the partner, I didn’t know what to do with my hands. She showed me the counter-pressure, then the hum. By the end I was the one singing.' },
  { who: 'Camille R.', when: 'Summer 2025', text: 'Second baby, first home birth. My first labor felt like something that happened to me. This one felt like something I did.' },
  { who: 'The Okafor family', when: 'Spring 2025', text: 'Our four-year-old sang the big-sibling song as his sister was born. We have it on video. We will be watching it forever.' },
  { who: 'Wren M.', when: 'Winter 2024', text: 'The postpartum visits saved me. Soup, a nap, and someone telling me I was doing beautifully. That’s all I needed, and she knew it.' },
]

export default function Stories() {
  return (
    <>
      <PageHero eyebrow="Birth Stories" title="Songs we have sung together">
        Every birth has its own melody. These families kindly let us share a few bars of theirs.
      </PageHero>
      <section className="section">
        <div className="grid grid--3 stories">
          {STORIES.map((s) => (
            <figure key={s.who} className="story">
              <blockquote>“{s.text}”</blockquote>
              <figcaption>
                <strong>{s.who}</strong>
                <span>{s.when}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="section cta">
        <h2>Your story is waiting</h2>
        <p>We’d be honored to learn the first notes of it.</p>
        <Link to="/inquire" className="btn">Start the conversation</Link>
      </section>
    </>
  )
}
