import { useState } from "react";
import SwipeDeck from "./SwipeDeck";
import Matches from "./Matches";
import MatchPopup from "./MatchPopup";

// The Discover tab: swipe cards + matches list
function Discover() {
  const [view, setView] = useState("swipe"); // "swipe" or "matches"
  const [matchedProfile, setMatchedProfile] = useState(null);

  const goToMatches = () => {
    setMatchedProfile(null);
    setView("matches");
  };

  return (
    <div>
      <header className="app-header">
        <h1 className="logo">coy</h1>
      </header>

      <div className="view-switch">
        <button
          className={view === "swipe" ? "switch-button switch-active" : "switch-button"}
          onClick={() => setView("swipe")}
        >
          Swipe
        </button>
        <button
          className={view === "matches" ? "switch-button switch-active" : "switch-button"}
          onClick={() => setView("matches")}
        >
          Matches
        </button>
      </div>

      {view === "swipe" && <SwipeDeck onMatch={setMatchedProfile} />}
      {view === "matches" && <Matches />}

      {matchedProfile && (
        <MatchPopup
          profile={matchedProfile}
          onKeepSwiping={() => setMatchedProfile(null)}
          onViewMatches={goToMatches}
        />
      )}
    </div>
  );
}

export default Discover;
