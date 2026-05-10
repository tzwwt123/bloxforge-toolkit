export function Header() {
  return (
    <header className="topbar">
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="/">
          <span className="brand-mark">B</span>
          <span>BloxForge Toolkit</span>
        </a>
        <div className="nav-links">
          <a href="#tools">Tools</a>
          <a href="#calculator">Calculator</a>
          <a href="#ideas">Ideas</a>
          <a href="#templates">Scripts</a>
          <a href="/about">About</a>
        </div>
      </nav>
    </header>
  );
}
