
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  Settings,
  LogOut
} from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>StudentHub</h2>

      <p className="menu-title">MAIN MENU</p>

      <nav>
        <a className="active" href="#">
          <LayoutDashboard size={20} /> Dashboard
        </a>

        <a href="#">
          <Users size={20} /> Students
        </a>

        <a href="#">
          <GraduationCap size={20} /> Courses
        </a>

        <a href="#">
          <BookOpen size={20} /> Reports
        </a>

        <a href="#">
          <Settings size={20} /> Settings
        </a>
      </nav>

      <div className="sidebar-bottom">
        <a href="#">
          <LogOut size={20} /> Logout
        </a>
      </div>
    </aside>
  );
}

export default Sidebar;
