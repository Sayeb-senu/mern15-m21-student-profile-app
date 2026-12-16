export default function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="/" aria-label="Student Profile home">
          <span className="brand-mark">S</span>
          <span>Student<span className="brand-light">Space</span></span>
        </a>
        <span className="header-tag">MERN 15 · M-21 Assignment</span>
      </div>
    </header>
  );
}