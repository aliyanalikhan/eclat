import SignupForm from '../components/SignupForm.jsx'
import { staticSeo } from '../data/seo.js'
import { useSeo } from '../lib/useSeo.js'

const path = '/books/under-the-baobab'

export default function Baobab() {
  useSeo({ ...staticSeo[path], path })

  return (
    <main className="page" id="main">
      <div style={{
        maxWidth: '1100px',
        margin: '0 auto',
        padding: '40px 20px',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '50px'
      }}>
        <div style={{
          flex: '1 1 320px',
          minWidth: 0
        }}>
          <p className="eyebrow eyebrow--accent">
            A gift from ÉCLAT Magazine and LaDidiér
          </p>
          <h1 className="display" style={{
            fontSize: 'clamp(42px, 5vw, 76px)',
            lineHeight: 1.1
          }}>
            Under the Baobab
          </h1>
          <p className="lede">
            54 stories. 162 proverbs.
          </p>
          <p className="card__dek">
            Discover a story and three proverbs from
            each of Africa’s 54 countries. Read a tale
            aloud, share a proverb that stays with you,
            and pass the book along to someone you love.
          </p>
        </div>

        <div style={{
          flex: '1 1 280px',
          textAlign: 'center'
        }}>
          <img
            src="/downloads/under-the-baobab-cover.jpg"
            alt="Under the Baobab book cover"
            width="600"
            height="900"
            style={{
              display: 'block',
              width: '100%',
              maxWidth: '360px',
              height: 'auto',
              margin: '0 auto'
            }}
          />
        </div>
      </div>

      <div style={{
        width: '100%',
        maxWidth: '600px',
        margin: '40px auto',
        padding: '30px 20px',
        boxSizing: 'border-box'
      }}>
        <SignupForm gift="under-the-baobab" />
      </div>
    </main>
  )
}


