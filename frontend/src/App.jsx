
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatsCards from "./components/StatsCards";
import StudentsTable from "./components/StudentsTable";
import StudentChart from "./components/StudentChart";
import RecentRegistrations from "./components/RecentRegistrations";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <Sidebar />

      <main className="main-content">
        <Header />

        <section className="dashboard-content">
          <StatsCards />
          <StudentChart />
          <RecentRegistrations />
          <StudentsTable />
        </section>
      </main>
    </div>
  );
}

export default App;
