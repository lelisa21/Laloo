export default function SiteFooter({ inner = false }) {
  const sendMessage = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get("name");
    const email = form.get("email");
    const message = form.get("message");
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
            <h2>Let’s talk.</h2>
          </div>
          <form className="contact-form" onSubmit={sendMessage}>
            <label>
              <span>Name</span>
              <input name="name" required placeholder="Your name" />
            </label>
            <label>
              <span>Email</span>
              <input name="email" type="email" required placeholder="you@example.com" />
            </label>
            <label className="contact-message">
              <span>Message</span>
              <textarea name="message" required rows="3" placeholder="Project or opportunity" />
            </label>
            <button className="btn p" type="submit">Send email <span aria-hidden="true">→</span></button>
          </form>
          <div className="inner-footer-meta">
            <div>
              <a href="https://github.com/lelisa21" target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href="https://linkedin.com/in/lelisa21" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="https://leetcode.com/lelisa21" target="_blank" rel="noopener noreferrer">LeetCode</a>
            </div>
            <span>Addis Ababa, Ethiopia</span>
            <span>+251 22 993 418</span>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer id="contact">
      <div className="wrap">
        <h2>Let’s build something people use.</h2>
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
          <span>+251 22 993 418</span>
          <span>Addis Ababa, Ethiopia</span>
        </div>
      </div>
    </footer>
  );
}
