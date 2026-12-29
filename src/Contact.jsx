import { useState } from 'react'
import { company } from './company.js'

export default function Contact() {
  const [notice, setNotice] = useState('')

  // No server needed: the enquiry opens in the visitor's email app.
  function send(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const text = `${form.get('message')}\n\nFrom: ${form.get('name')}\nReply to: ${form.get('reply')}`

    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent('Mineral enquiry')}&body=${encodeURIComponent(text)}`
    setNotice(`Press send in your email app to finish. If it did not open, write to ${company.email}.`)
  }

  return (
    <section id="contact" className="contact">
      <div className="wrap split">
        <div>
          <h2>Buying or selling minerals?</h2>
          <p>Tell us the mineral, the quantity and where it is or where it needs to go.</p>
          <address>
            <a href={`mailto:${company.email}`}>{company.email}</a>
            {company.address && <span>{company.address}</span>}
          </address>
        </div>
        <form onSubmit={send}>
          <label>
            Name
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            Phone or email
            <input name="reply" required />
          </label>
          <label>
            What do you need?
            <textarea name="message" rows="4" required />
          </label>
          <button type="submit">Write to us</button>
          <p role="status">{notice}</p>
        </form>
      </div>
    </section>
  )
}
