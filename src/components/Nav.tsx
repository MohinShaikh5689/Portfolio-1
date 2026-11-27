export function Nav() {
  return (
    <header className="nav">
      <a className="nav__mark" href="#top" aria-label="Mohin Shaikh, back to top">MS</a>
      <div className="nav__now">
        <span className="eq" aria-hidden="true"><i /><i /><i /><i /></span>
        <span className="nav__now-text">Now: voice agents at AttoWorks</span>
      </div>
      <nav className="nav__links" aria-label="Sections">
        <a href="#ai">AI work</a>
        <a href="#experience">Experience</a>
        <a href="#apps">Apps</a>
        <a href="#olympus">GoW3 iOS</a>
        <a href="#skills">Skills</a>
        <a href="#dashboards">Dashboards</a>
        <a href="#contact" className="nav__cta">Contact</a>
      </nav>
    </header>
  )
}
