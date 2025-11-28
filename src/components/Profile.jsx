export default function ProfileCard({data}) {
  const p = data.profile;
  const stats = data.statistics;

  return (
    <div className="profile-card">
      <div className="profile-header">
        <img src={p.photo_url} alt={p.full_name} className="profile-photo" />

        <div className="profile-info">
          <h2>{p.full_name}</h2>
          <p className="headline">{p.headline}</p>
          
          <div className="meta-row">
            <span className="badge">{p.nim}</span>
            <span className="badge">{p.prodi}</span>
            <span className="badge">Angkatan {p.angkatan}</span>
          </div>

          <div className="location-row">
            <span>{p.location},</span>
            <span className="views"> {stats.views_count} views</span>
          </div>

          <p className="bio">{p.short_bio}</p>
          <button className="btn-portfolio">
            <a
            href= {p.portfolio_url}
            className="portfolio-btn"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download CV
           </a>
          </button>
        </div>
      </div>
    </div>
  );
}
