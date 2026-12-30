import './BadgeToast.css';

export default function BadgeToast({ badge }) {
  return (
    <div className="badge-notification" role="status">
      {badge && (
        <div className="badge-earned" key={badge.id}>
          <span className="badge-icon-large" aria-hidden="true">{badge.icon}</span>
          <div>
            <div className="badge-earned-title">Badge Earned!</div>
            <div className="badge-earned-name">{badge.name}</div>
            <div className="badge-earned-points">+{badge.points} points</div>
          </div>
        </div>
      )}
    </div>
  );
}
