import { useEffect, useState } from "react";

function Matches({ currentUserId }) {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const response = await fetch(`http://localhost:8000/matches/${currentUserId}`);
        const data = await response.json();

        setMatches(data.matches);
      } catch (error) {
        console.error("Error fetching matches:", error);
      }
    };

    fetchMatches();
  }, [currentUserId]);

  return (
    <section>
      <h2 className="section-title">Your matches</h2>

      {matches.length === 0 && (
        <p className="empty-matches">No matches yet. Keep swiping!</p>
      )}

      {matches.map((user) => (
        <div key={user.id} className="match-row">
          <div className={`match-avatar color-${user.id % 5}`}>
            {user.name[0]}
            {user.photo && (
              <img
                src={user.photo}
                alt={user.name}
                onError={(event) => (event.target.style.display = "none")}
              />
            )}
          </div>

          <div>
            <h3 className="match-name">{user.name}</h3>
            <p className="match-info">
              {user.age} · {user.city}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}

export default Matches;