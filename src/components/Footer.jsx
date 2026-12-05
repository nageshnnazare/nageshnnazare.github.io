import { ArrowUp } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap foot">
        <p className="footer-copy">
          Nagesh N Nazare &copy; {new Date().getFullYear()}
        </p>
        <a className="btn footer-top-button" href="#top">
          <ArrowUp aria-hidden="true" />
          <span>Back to top</span>
        </a>
      </div>
    </footer>
  )
}
