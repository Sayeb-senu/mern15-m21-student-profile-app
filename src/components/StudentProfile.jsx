export default function StudentProfile({
  name,
  studentId,
  department,
  email,
  image,
  isActive,
  showDetails,
  onToggleDetails,
}) {
  return (
    <section className="profile-card panel">
      <div className="profile-top">
        <div className="avatar-wrap">
          <img className="profile-image" src={image} alt={name} />
          <span className={`status-dot ${isActive ? 'online' : 'offline'}`} />
        </div>
        <div className="profile-heading">
          <span className="section-kicker">STUDENT PROFILE</span>
          <h2>{name}</h2>
          <p>{department}</p>
          <span className={`status-label ${isActive ? 'active' : 'inactive'}`}>
            {isActive ? 'Active student' : 'Inactive student'}
          </span>
        </div>
      </div>

      <div className="profile-divider" />
      <div className="profile-details">
        {showDetails ? (
          <div className="details-grid">
            <div className="detail-item">
              <span>Student ID</span>
              <strong>{studentId}</strong>
            </div>
            <div className="detail-item">
              <span>Department</span>
              <strong>{department}</strong>
            </div>
            <div className="detail-item detail-email">
              <span>Email address</span>
              <strong>{email}</strong>
            </div>
          </div>
        ) : (
          <p className="muted hidden-note">Student details are hidden. Click below to view them.</p>
        )}
      </div>

      <div className="profile-actions">
        <button className="button button-outline" onClick={onToggleDetails}>
          {showDetails ? 'Hide Details' : 'Show Details'}
        </button>
        <p className={`activity-message ${isActive ? 'active-text' : 'inactive-text'}`}>
          {isActive ? 'Student is currently active.' : 'Student is currently inactive.'}
        </p>
      </div>
    </section>
  );
}