export default function Experience({data}) {
  return (
    <div className="exp-container">
      <h2 className="exp-title">Experience</h2>

      <div className="exp-timeline">
        {data.experiences.map((exp) => (
          <div key={exp.id} className="exp-card">
            <div className="exp-left-line"></div>

            <div className="exp-content">
              <div className="exp-header">
                <h3 className="exp-role">
                  {exp.title} {exp.is_current && <span className="tag-current">Current</span>}
                </h3>
                <span className={`tag-type ${exp.experience_type}`}>
                  {exp.experience_type}
                </span>
              </div>

              <p className="exp-org">{exp.organization}</p>

              <p className="exp-dates">
                {new Date(exp.start_date).toLocaleString("en-US", {
                  month: "short",
                  year: "numeric",
                })}
                {" - "}
                {exp.is_current
                  ? "Present"
                  : new Date(exp.end_date).toLocaleString("en-US", {
                      month: "short",
                      year: "numeric",
                    })}
              </p>

              <p className="exp-desc">{exp.description}</p>

              {exp.technologies && (
                <div className="exp-tech-list">
                  {exp.technologies.map((tech, i) => (
                    <span key={i} className="exp-tech-tag">{tech}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
