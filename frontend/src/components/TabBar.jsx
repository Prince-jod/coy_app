// Bottom tab bar: Home and Discover
function TabBar({ activeTab, onChangeTab }) {
  return (
    <nav className="tab-bar">
      <button
        className={activeTab === "home" ? "tab-button tab-active" : "tab-button"}
        onClick={() => onChangeTab("home")}
      >
        <span className="tab-icon">🏠</span>
        <span>Home</span>
      </button>

      <button
        className={activeTab === "discover" ? "tab-button tab-active" : "tab-button"}
        onClick={() => onChangeTab("discover")}
      >
        <span className="tab-icon">🔥</span>
        <span>Discover</span>
      </button>
    </nav>
  );
}

export default TabBar;
