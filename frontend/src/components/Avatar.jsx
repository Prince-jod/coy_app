// Round profile picture.
// The first letter stays behind the photo, so if the photo fails to load
// we still see a nice colored circle with a letter.
function Avatar({ profile, size }) {
  return (
    <div className={`avatar avatar-${size} color-${profile.id % 5}`}>
      {profile.name[0]}

      {profile.photo && (
        <img
          src={profile.photo}
          alt={profile.name}
          onError={(event) => (event.target.style.display = "none")}
        />
      )}
    </div>
  );
}

export default Avatar;
