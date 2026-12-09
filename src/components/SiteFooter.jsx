export default function SiteFooter({ inner = false }) {
  const sendMessage = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const message = String(form.get("message") || "").trim();
    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
    window.location.href = `mailto:lelisahailu22@gmail.com?subject=${subject}&body=${body}`;
  };

  if (inner) {
    return (
      <footer id="contact" className="inner-footer">
        <div className="wrap">
          <div className="contact-heading">
            <p className="pd-kicker">Contact</p>
            <h2>Let’s build something useful.</h2>
            <p className="contact-lead">Have a project, role, or collaboration in mind? Send a note and I’ll reply by email.</p>
            <a className="contact-direct" href="mailto:lelisahailu22@gmail.com">lelisahailu22@gmail.com</a>
          </div>
          <form className="contact-form" onSubmit={sendMessage}>
            <label>
              <span>Name</span>
              <input name="name" autoComplete="name" required placeholder="Your name" />
            </label>
            <label>
              <span>Email</span>
              <input name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
            </label>
            <label className="contact-message">
              <span>Message</span>
              <textarea name="message" required rows="4" placeholder="Tell me about the project, role, or problem you want to solve." />
            </label>
            <div className="contact-form-foot">
              <button className="btn p" type="submit">Open email draft <span aria-hidden="true">→</span></button>
              <p className="contact-note">This opens your mail app with the message prefilled.</p>
            </div>
          </form>
          <div className="inner-footer-meta">
            <div className="inner-footer-links">
              <a href="https://github.com/lelisa21" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://linkedin.com/in/lelisa21" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://leetcode.com/lelisa21" target="_blank" rel="noopener noreferrer">LeetCode</a>
            </div>
            <span>Addis Ababa, Ethiopia</span>
            <a className="inner-footer-phone" href="tel:+25122993418">+251 22 993 418</a>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer id="contact">
      <div className="wrap">
        <p className="pd-kicker">Contact</p>
        <h2>Let’s build something people use.</h2>
        <p className="footer-lead">Open to product engineering roles, freelance work, and meaningful collaborations.</p>
        <a className="m" href="mailto:lelisahailu22@gmail.com">
          lelisahailu22@gmail.com
        </a>
        <div className="soc">
          <a href="https://github.com/lelisa21" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href="https://linkedin.com/in/lelisa21" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href="https://leetcode.com/lelisa21" target="_blank" rel="noopener noreferrer">
            LeetCode
          </a>
          <a href="tel:+25122993418">+251 22 993 418</a>
          <span>Addis Ababa, Ethiopia</span>
        </div>
      </div>
    </footer>
  );
}
