
import { useState, useEffect } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import API from "../services/api";

function StudentChart() {
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    const fetchChartData = async () => {
      try {
        const response = await API.get("/students");

        const students = response.data;

        const courseCounts = {};

        students.forEach((student) => {
          const course = student.course || "Other";

          courseCounts[course] =
            (courseCounts[course] || 0) + 1;
        });

        const formattedData = Object.entries(courseCounts).map(
          ([course, count]) => ({
            course,
            students: count
          })
        );

        setChartData(formattedData);

      } catch (error) {
        console.error("Chart error:", error);
      }
    };

    fetchChartData();
  }, []);

  return (
    <div className="chart-card">
      <h2>Students by Course</h2>
      <p>Course-wise student distribution</p>

      {chartData.length === 0 ? (
        <p>No student data available.</p>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="course" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar
              dataKey="students"
              fill="#6366f1"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

export default StudentChart;
