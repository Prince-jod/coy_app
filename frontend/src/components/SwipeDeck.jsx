import { useEffect, useRef, useState } from "react";
import { getFeed, postSwipe } from "../api";
import ProfileCard from "./ProfileCard";

const ANIMATION_TIME = 400; // same as the CSS transition time (0.4s)
const SWIPE_LIMIT = 100; // drag more than 100px to Like or Pass

function SwipeDeck({ onMatch }) {
  const [profiles, setProfiles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const [isSwiping, setIsSwiping] = useState(false); // true while a swipe is saving
  const [isDragging, setIsDragging] = useState(false); // true while finger/mouse is down
  const [offsetX, setOffsetX] = useState(0); // how far the card moved left or right

  const startXRef = useRef(0);
  const timerRef = useRef(null);

  // The card on screen is always the first profile in the list
  const currentProfile = profiles[0];

  // Load profiles from the backend
  const loadProfiles = async () => {
    setIsLoading(true);
    setLoadError("");

    try {
      const list = await getFeed();
      setProfiles(list);
    } catch (error) {
      setLoadError(error.message);
    }

    setIsLoading(false);
  };

  useEffect(() => {
    loadProfiles();
    return () => clearTimeout(timerRef.current);
  }, []);

  // Like or Pass (used by the buttons and by dragging)
  const handleSwipe = async (action) => {
    // Ignore extra clicks while a swipe is saving
    if (isSwiping || !currentProfile) return;

    setIsSwiping(true);
    setErrorMessage("");

    try {
      // 1. Save the swipe in the database first
      const data = await postSwipe(currentProfile.id, action);

      // 2. It was saved, so move the card off the screen
      const exitX = action === "Like" ? window.innerWidth : -window.innerWidth;
      setOffsetX(exitX);

      // 3. If both users liked each other, show the match screen
      if (data.matched) {
        onMatch(currentProfile);
      }

      // 4. After the animation, remove the card. The next one shows up.
      timerRef.current = setTimeout(() => {
        setProfiles((oldList) => oldList.slice(1));
        setOffsetX(0);
        setIsSwiping(false);
      }, ANIMATION_TIME);
    } catch (error) {
      // Saving failed: keep the card and bring it back to the center
      setErrorMessage(error.message);
      setOffsetX(0);
      setIsSwiping(false);
    }
  };

  // ----- Dragging (finger on phone, mouse on desktop) -----
  const handlePointerDown = (event) => {
    if (isSwiping) return;

    startXRef.current = event.clientX;
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!isDragging) return;

    setOffsetX(event.clientX - startXRef.current);
  };

  const handlePointerUp = () => {
    if (!isDragging) return;

    setIsDragging(false);

    if (offsetX > SWIPE_LIMIT) {
      handleSwipe("Like");
    } else if (offsetX < -SWIPE_LIMIT) {
      handleSwipe("Pass");
    } else {
      setOffsetX(0); // not far enough, go back to the center
    }
  };

  // ----- Card look while moving -----
  const cardStyle = {
    transform: `translateX(${offsetX}px) rotate(${offsetX / 20}deg)`,
    transition: isDragging ? "none" : "transform 0.4s ease, opacity 0.4s ease",
    opacity: Math.abs(offsetX) >= window.innerWidth ? 0 : 1
  };

  // LIKE / NOPE labels get stronger as the card moves
  const likeOpacity = Math.min(Math.max(offsetX, 0) / SWIPE_LIMIT, 1);
  const passOpacity = Math.min(Math.max(-offsetX, 0) / SWIPE_LIMIT, 1);

  return (
    <div>
      {errorMessage && <p className="error-message">{errorMessage}</p>}

      <div className="card-area">
        {isLoading && <p className="status-text">Loading profiles...</p>}

        {loadError && (
          <div className="empty-card">
            <div className="empty-emoji">😕</div>
            <h2 className="empty-title">Something went wrong</h2>
            <p className="empty-text">{loadError}</p>
            <button className="retry-button" onClick={loadProfiles}>
              Try again
            </button>
          </div>
        )}

        {!isLoading && !loadError && !currentProfile && (
          <div className="empty-card">
            <div className="empty-emoji">✨</div>
            <h2 className="empty-title">You're all caught up</h2>
            <p className="empty-text">
              No more profiles right now. Check back soon!
            </p>
          </div>
        )}

        {currentProfile && (
          // key makes React create a fresh card for every new profile
          <div
            key={currentProfile.id}
            className="swipe-card"
            style={cardStyle}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
          >
            <ProfileCard profile={currentProfile} />

            <div className="stamp stamp-like" style={{ opacity: likeOpacity }}>
              LIKE
            </div>
            <div className="stamp stamp-pass" style={{ opacity: passOpacity }}>
              NOPE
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
    </div>
  );
}

export default SwipeDeck;
