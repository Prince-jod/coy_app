import { useEffect, useRef, useState } from "react";
import Matches from "./components/Matches";
import "./swipe.css";

const ANIMATION_TIME = 400;

function App() {
    const currentUserId = 6;
  const [profiles, setProfiles] = useState([]);
  const [isSwiping, setIsSwiping] = useState(false); 
  const [swipeDirection, setSwipeDirection] = useState(""); 
  const [errorMessage, setErrorMessage] = useState("");
  const [matchMessage, setMatchMessage] = useState("");

  const timerRef = useRef(null);

  
  const currentProfile = profiles[0];

  const handleSwipe = async (action) => {
    if (isSwiping || !currentProfile) return;

    setIsSwiping(true);
    setErrorMessage("");
    setMatchMessage("");

    try {
      const response = await fetch(`http://localhost:8000/swipe/${currentUserId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          to_user_id: currentProfile.id,
          action: action,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(data.message || "Could not save your swipe. Try again.");
        setIsSwiping(false);
        return;
      }

      setSwipeDirection(action === "Like" ? "right" : "left");

      if (data.matched) {
        setMatchMessage("It's a match! ❤️");
      }

      timerRef.current = setTimeout(() => {
        setProfiles((prevProfiles) => prevProfiles.slice(1));
        setSwipeDirection("");
        setIsSwiping(false);
      }, ANIMATION_TIME);
    } catch (error) {
      console.error("Swipe Error:", error);
      setErrorMessage("Network error. Please try again.");
      setIsSwiping(false);
    }
  };

  useEffect(() => {
    const fetchProfiles = async () => {
      try {
        const response = await fetch(`http://localhost:8000/feed/${currentUserId}`);
        const data = await response.json();

        setProfiles(data.profiles);
      } catch (error) {
        console.error("Error fetching profiles:", error);
      }
    };

    fetchProfiles();

    return () => clearTimeout(timerRef.current);
  }, []);

  const cardClass = swipeDirection
    ? `swipe-card swipe-${swipeDirection}`
    : "swipe-card";

  return (
    <div>
      <header className="app-header">
        <h1 className="logo">coy</h1>
        <p className="tagline">Swipe right on someone interesting</p>
      </header>

      {matchMessage && <p className="match-message">{matchMessage}</p>}
      {errorMessage && <p className="error-message">{errorMessage}</p>}

      <div className="card-area">
        {!currentProfile && (
          <div className="empty-card">
            <div className="empty-emoji">✨</div>
            <h2 className="empty-title">You're all caught up</h2>
            <p className="empty-text">No more profiles right now. Check back soon!</p>
          </div>
        )}

        {currentProfile && (
          <div key={currentProfile.id} className={cardClass}>
            <div className={`card-top color-${currentProfile.id % 5}`}>
              
              <span className="card-initial">{currentProfile.name[0]}</span>

              {currentProfile.photo && (
                <img
                  className="card-photo"
                  src={currentProfile.photo}
                  alt={currentProfile.name}
                  onError={(event) => (event.target.style.display = "none")}
                />
              )}

              <span className="age-badge">{currentProfile.age}</span>
            </div>

            <div className="card-body">
              <h2 className="card-name">{currentProfile.name}</h2>
              <p className="card-city">📍 {currentProfile.city}</p>
              <p className="card-bio">{currentProfile.bio}</p>

              {Array.isArray(currentProfile.interests) && (
                <div className="chip-list">
                  {currentProfile.interests.map((interest) => (
                    <span key={interest} className="chip">
                      {interest}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {currentProfile && (
        <div className="swipe-buttons">
          <button
            className="circle-button pass-button"
            aria-label="Pass"
            disabled={isSwiping}
            onClick={() => handleSwipe("Pass")}
          >
            ✕
          </button>

          <button
            className="circle-button like-button"
            aria-label="Like"
            disabled={isSwiping}
            onClick={() => handleSwipe("Like")}
          >
            ♥
          </button>
        </div>
      )}

     <Matches currentUserId={currentUserId} />
    </div>
  );
}

export default App;
