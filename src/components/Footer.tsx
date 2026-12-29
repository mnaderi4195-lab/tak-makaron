import { logo, navItems } from '../data'

export default function Footer() {
  const year = new Date().getFullYear().toLocaleString('fa-IR', { useGrouping: false })
  return (
    <footer className="footer">
      <div className="container footer__inner glass">
        <div className="footer__brand">
          <img src={logo} alt="لوگوی تک ماکارون" />
          <div>
            <strong>تک ماکارون</strong>
            <p>پاستا، تنقلات و مخلوط‌های آماده پخت.</p>
          </div>
        </div>
        <nav className="footer__nav" aria-label="پیوندهای پایین صفحه">
          {navItems.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <small>© {year} تک ماکارون؛ تمامی حقوق محفوظ است.</small>
      </div>
    </footer>
  )
}
