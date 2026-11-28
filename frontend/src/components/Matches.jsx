import { useEffect, useState } from "react";
import { getMatches } from "../api";
import Avatar from "./Avatar";

// List of mutual matches
function Matches() {
  const [matches, setMatches] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const loadMatches = async () => {
      try {
        const list = await getMatches();
        setMatches(list);
      } catch (error) {
        setErrorMessage(error.message);
      }

      setIsLoading(false);
    };

    loadMatches();
  }, []);

  if (isLoading) {
    return <p className="status-text">Loading matches...</p>;
  }

  if (errorMessage) {
    return <p className="error-message">{errorMessage}</p>;
  }

  if (matches.length === 0) {
    return (
      <div className="empty-card">
        <div className="empty-emoji">💌</div>
        <h2 className="empty-title">No matches yet</h2>
        <p className="empty-text">
          A match happens only when you both like each other. Keep swiping!
        </p>
      </div>
    );
  }

  return (
    <section>
      <h2 className="section-title">Your matches ({matches.length})</h2>

      {matches.map((user) => (
        <div key={user.id} className="match-row">
          <Avatar profile={user} size="small" />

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
