export default function SiteFooter({ inner = false }) {
  if (inner) {
    return (
      <footer id="contact" className="inner-footer">
        <div className="wrap">
          <div className="inner-footer-lead">
            <p>Available for considered work</p>
            <h2>Let’s build something useful.</h2>
          </div>
          <a className="inner-footer-email" href="mailto:lelisahailu22@gmail.com">
            lelisahailu22@gmail.com <span aria-hidden="true">↗</span>
          </a>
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
