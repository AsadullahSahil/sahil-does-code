import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link href="/" className="footer-brand">
          SahilDoesCode<span>.</span>
        </Link>

        <p>
          Building thoughtful digital experiences with modern web technology.
        </p>

        <div className="footer-links">
          <a
            href="https://github.com/AsadullahSahil"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/sahildoesc​ode/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn ↗
          </a>

          <a href="mailto:sahildoescode@gmail.com">
            Email ↗
          </a>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} SahilDoesCode</span>
          <span>Designed & built with care.</span>
        </div>
      </div>
    </footer>
  );
}