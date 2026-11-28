import Avatar from "./Avatar";

// Full screen "It's a match!" message
function MatchPopup({ profile, onKeepSwiping, onViewMatches }) {
  return (
    <div className="match-popup" role="dialog" aria-label="It's a match">
      <div className="match-popup-box">
        <h2 className="match-title">It's a match!</h2>
        <p className="match-subtitle">You and {profile.name} liked each other</p>

        <div className="match-popup-photo">
          <Avatar profile={profile} size="large" />
          <span className="match-heart">❤️</span>
        </div>

        <button className="popup-button popup-main" onClick={onViewMatches}>
          View matches
        </button>
        <button className="popup-button popup-second" onClick={onKeepSwiping}>
          Keep swiping
        </button>
      </div>
    </div>
  );
}

export default MatchPopup;
