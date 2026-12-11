import { useState } from 'react'

const links = [
  { href: '#hero', label: 'Start' },
  { href: '#about', label: 'O stronie' },
  { href: '#animals', label: 'Gatunki' },
  { href: '#trivia', label: 'Ciekawostki' },
  { href: '#contact', label: 'Kontakt' },
]

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="container nav-container">
        <a href="#" className="logo">Świat Zwierząt</a>

        <button
          className="menu-toggle"
          aria-label="Otwórz menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <nav className={menuOpen ? 'nav active' : 'nav'}>
          <ul className="nav-list">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="nav-link" onClick={() => setMenuOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header