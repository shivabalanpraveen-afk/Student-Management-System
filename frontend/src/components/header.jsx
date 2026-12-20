
import { Bell, Search } from "lucide-react";

function Header() {
  return (
    <header className="header">
      <div>
        <h1>Dashboard</h1>
        <p>Welcome back! Here's your student overview.</p>
      </div>

      <div className="header-actions">
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search anything..."
          />
        </div>

        <button className="notification-btn">
          <Bell size={20} />
        </button>

        <div className="profile">
          <div className="avatar">PK</div>
          <div>
            <strong>Praveen K</strong>
            <small>Administrator</small>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
