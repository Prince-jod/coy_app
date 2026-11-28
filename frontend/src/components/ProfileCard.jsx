// What is shown inside one swipe card: photo, name, age, city, bio, interests
function ProfileCard({ profile }) {
  return (
    <div>
      <div className={`card-top color-${profile.id % 5}`}>
        <span className="card-initial">{profile.name[0]}</span>

        {profile.photo && (
          <img
            className="card-photo"
            src={profile.photo}
            alt={profile.name}
            draggable="false"
            onError={(event) => (event.target.style.display = "none")}
          />
        )}

        <span className="age-badge">{profile.age}</span>
      </div>

      <div className="card-body">
        <h2 className="card-name">{profile.name}</h2>
        <p className="card-city">📍 {profile.city}</p>
        <p className="card-bio">{profile.bio}</p>

        {Array.isArray(profile.interests) && (
          <div className="chip-list">
            {profile.interests.map((interest) => (
              <span key={interest} className="chip">
                {interest}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default ProfileCard;
