import { useState } from "react";
import TabBar from "./components/TabBar";
import Discover from "./components/Discover";
import "./swipe.css";

function App() {
  const [activeTab, setActiveTab] = useState("discover");

  return (
    <div>
      <main className="app-content">
        {/* Home tab is blank on purpose (placeholder) */}
        {activeTab === "home" && <div className="home-tab"></div>}

        {activeTab === "discover" && <Discover />}
      </main>

      <TabBar activeTab={activeTab} onChangeTab={setActiveTab} />
    </div>
  );
}

export default App;
