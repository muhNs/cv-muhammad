export default function Skills({data}) {
  return (
    <div className="skills-container">
      <h2 className="skills-title">Skills & Expertise</h2>
      <div className="skills-grid">
        {data.skills.map((skill) => (
          <div key={skill.id} className="skill-card">
            <div className="skill-header">
              <img
                src={skill.icon_url}
                alt={skill.name}
                className="skill-icon"
              />
              <div>
                <h3 className="skill-name">{skill.name}</h3>
                <p className="skill-exp">
                  {skill.years_of_experience} years experience
                </p>
              </div>
              {skill.is_main && <span className="badge-main">Main</span>}
            </div>
            
            <p className="skill-level">
              {skill.level.charAt(0).toUpperCase() + skill.level.slice(1)}
            </p>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: skill.level === "advanced" ? "100%" : "66%" }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
