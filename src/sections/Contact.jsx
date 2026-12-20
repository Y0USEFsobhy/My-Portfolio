import { useState } from "react";
import emailjs from "emailjs-com";
import toast, { Toaster } from "react-hot-toast";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  function handleChange(e) { setForm({ ...form, [e.target.name]: e.target.value }); }
  async function handleSubmit(e) {
    e.preventDefault();
    setSending(true);
    try {
      await toast.promise(emailjs.send("service_pia3fdg", "template_k6xtx5l", form, "_GoQ19LbpDWhLygsh"), {
        loading: "Sending...", success: "Message sent!", error: "Failed to send. Please try again."
      });
      setForm({ name: "", email: "", message: "" });
    } catch { /* The notification displays the error. */ }
    finally { setSending(false); }
  }
  return <section id="contact" className="section-shell contact-section">
    <div className="section-heading"><div><p className="section-label">Get in touch</p><h2>Contact</h2></div></div>
    <Toaster />
    <div className="contact-grid">
      <div className="contact-details"><h3>Establish Connection</h3>
        <p><span>My email</span><a href="mailto:yyousefsobhyy@gmail.com">yyousefsobhyy@gmail.com</a></p>
        <p><span>My phone</span><a href="tel:01013555036">0101 3555 036</a></p>
        <p><span>My Social</span></p>
        <div className="social-links">
          <a href="https://github.com/Y0USEFsobhy" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="https://www.linkedin.com/in/yousef-sobhy-3978a2262/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href="https://wa.me/201013555036" target="_blank" rel="noreferrer">WhatsApp ↗</a>
        </div>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="name">Your name</label><input id="name" name="name" value={form.name} onChange={handleChange} placeholder="Enter your name" required />
        <label htmlFor="email">Your email</label><input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="Enter your email" required />
        <label htmlFor="message">Message</label><textarea id="message" name="message" value={form.message} onChange={handleChange} placeholder="Write your message" rows="4" required />
        <button className="primary-button" disabled={sending}>{sending ? "Sending…" : "Send message"}</button>
      </form>
    </div>
  </section>;
}
export default Contact;
