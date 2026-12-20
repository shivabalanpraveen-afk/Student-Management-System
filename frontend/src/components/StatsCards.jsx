
import { useState, useEffect } from "react";
import {
  Users,
  GraduationCap,
  BookOpen,
  UserCheck
} from "lucide-react";

import API from "../services/api";

function StatsCards() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await API.get("/students");
        setStudents(response.data);
      } catch (error) {
        console.error("Statistics error:", error);
      }
    };

    fetchStudents();
  }, []);

  const totalStudents = students.length;

  // Until a real status field is available,
  // all registered students are counted as active.
  const activeStudents = totalStudents;

  const totalCourses = new Set(
    students.map((student) => student.course).filter(Boolean)
  ).size;

  const newRegistrations = students.filter((student) => {
    if (!student.created_at) return false;

    const date = new Date(student.created_at);
    const today = new Date();

    return (
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  }).length;

  const stats = [
    {
      title: "Total Students",
      value: totalStudents,
      icon: Users,
      color: "blue"
    },
    {
      title: "Active Students",
      value: activeStudents,
      icon: UserCheck,
      color: "green"
    },
    {
      title: "Total Courses",
      value: totalCourses,
      icon: GraduationCap,
      color: "purple"
    },
    {
      title: "New Registrations",
      value: newRegistrations,
      icon: BookOpen,
      color: "orange"
    }
  ];

  return (
    <div className="stats-grid">
      {stats.map((stat, index) => {
        const Icon = stat.icon;

        return (
          <div className="stat-card" key={index}>
            <div className={`stat-icon ${stat.color}`}>
              <Icon size={24} />
            </div>

            <div>
              <h3>{stat.value}</h3>
              <p>{stat.title}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default StatsCards;
