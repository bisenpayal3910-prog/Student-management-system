import {
  Users,
  UserCheck,
  BookOpen,
  GraduationCap
} from "lucide-react";

import StatCard from "../components/StatCard";

function Dashboard() {

  const stats = [
    {
      title: "Total Students",
      value: "1,250",
      icon: Users,
      color: "#2563eb",
      change: "+12% from last month"
    },
    {
      title: "Active Students",
      value: "1,080",
      icon: UserCheck,
      color: "#16a34a",
      change: "+8% from last month"
    },
    {
      title: "Total Courses",
      value: "24",
      icon: BookOpen,
      color: "#9333ea",
      change: "+3 new courses"
    },
    {
      title: "Graduates",
      value: "320",
      icon: GraduationCap,
      color: "#ea580c",
      change: "+15% this year"
    }
  ];

  return (

    <div className="dashboard">

      <div className="page-heading">
        <div>
          <h1>Dashboard Overview</h1>
          <p>Manage your institution from one place.</p>
        </div>

        <button className="primary-btn">
          + Add Student
        </button>
      </div>

      <div className="stats-grid">

        {stats.map((stat) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            color={stat.color}
            change={stat.change}
          />
        ))}

      </div>

      <div className="welcome-panel">

        <h2>Welcome to EduManage!</h2>

        <p>
          Your student management dashboard is ready.
          Start managing students, courses and attendance.
        </p>

      </div>

    </div>

  );

}

export default Dashboard;