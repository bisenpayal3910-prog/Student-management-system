import { useEffect, useState } from "react";

import {
  Users,
  UserCheck,
  BookOpen,
  GraduationCap
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import StatCard from "../components/StatCard";
import { getStudents } from "../utils/storage";

function Dashboard() {

  const [students, setStudents] = useState(getStudents);

  useEffect(() => {

    function updateStudents() {
      setStudents(getStudents());
    }

    window.addEventListener("studentsUpdated", updateStudents);

    return () => {
      window.removeEventListener("studentsUpdated", updateStudents);
    };

  }, []);

  const totalStudents = students.length;

  const activeStudents = students.filter(
    (s) => s.status === "Active"
  ).length;

  const inactiveStudents = students.filter(
    (s) => s.status === "Inactive"
  ).length;

  const totalCourses = new Set(
    students.map((s) => s.course)
  ).size;

  const stats = [
    {
      title: "Total Students",
      value: totalStudents,
      icon: Users,
      color: "#2563eb",
      change: "Registered students"
    },
    {
      title: "Active Students",
      value: activeStudents,
      icon: UserCheck,
      color: "#16a34a",
      change: "Currently active"
    },
    {
      title: "Inactive Students",
      value: inactiveStudents,
      icon: BookOpen,
      color: "#9333ea",
      change: "Currently inactive"
    },
    {
      title: "Total Courses",
      value: totalCourses,
      icon: GraduationCap,
      color: "#ea580c",
      change: "Available courses"
    }
  ];

  const courseData = Object.entries(
    students.reduce((result, student) => {
      result[student.course] =
        (result[student.course] || 0) + 1;

      return result;
    }, {})
  ).map(([course, count]) => ({
    course,
    count
  }));

  const recentStudents = [...students]
    .sort((a, b) => b.id - a.id)
    .slice(0, 5);

  return (

    <div className="dashboard">

      <div className="page-heading">

        <div>
          <h1>Dashboard Overview</h1>
          <p>Real-time student management overview.</p>
        </div>

      </div>

      <div className="stats-grid">

        {stats.map((stat) => (
          <StatCard
            key={stat.title}
            {...stat}
          />
        ))}

      </div>

      <div className="analytics-grid">

        <div className="analytics-card">

          <h2>Course Analytics</h2>

          <p>Students enrolled in each course</p>

          {courseData.length > 0 ? (

            <div className="chart-container">

              <ResponsiveContainer width="100%" height={280}>

                <BarChart data={courseData}>

                  <XAxis dataKey="course" />

                  <YAxis allowDecimals={false} />

                  <Tooltip />

                  <Bar
                    dataKey="count"
                    fill="#2563eb"
                    radius={[6, 6, 0, 0]}
                  />

                </BarChart>

              </ResponsiveContainer>

            </div>

          ) : (

            <div className="empty-state">
              <p>Add students to see course analytics.</p>
            </div>

          )}

        </div>

        <div className="analytics-card">

          <h2>Student Overview</h2>

          <div className="overview-item">
            <span>Active Students</span>
            <strong>{activeStudents}</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-active"
              style={{
                width: totalStudents
                  ? `${activeStudents / totalStudents * 100}%`
                  : "0%"
              }}
            />
          </div>

          <div className="overview-item">
            <span>Inactive Students</span>
            <strong>{inactiveStudents}</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-inactive"
              style={{
                width: totalStudents
                  ? `${inactiveStudents / totalStudents * 100}%`
                  : "0%"
              }}
            />
          </div>

        </div>

      </div>

      <div className="analytics-card recent-section">

        <h2>Recent Students</h2>

        <div className="table-wrapper">

          <table>

            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Course</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              {recentStudents.length > 0 ? (

                recentStudents.map((student) => (

                  <tr key={student.id}>

                    <td>{student.name}</td>

                    <td>{student.email}</td>

                    <td>{student.course}</td>

                    <td>
                      <span className={`status-badge ${student.status.toLowerCase()}`}>
                        {student.status}
                      </span>
                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td colSpan="4">
                    No students added yet.
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>

  );

}

export default Dashboard;