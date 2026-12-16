export default function StudentInfo({ skills }) {
  return (
    <section className="panel skills-panel">
      <div className="section-heading">
        <div>
          <span className="section-kicker">WHAT I KNOW</span>
          <h2>Skills & Technologies</h2>
        </div>
        <span className="count-badge">{skills.length} skills</span>
      </div>
      <ul className="skills-list">
        {skills.map((skill) => (
          <li className="skill-chip" key={skill}>
            <span className="skill-check">✓</span>
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}