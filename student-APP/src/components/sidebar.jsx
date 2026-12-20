import { NavLink } from "react-router-dom";

import {
    LayoutDashboard,
    Users,
    CalendarCheck,
    BookOpen,
    Award,
    Settings,
    GraduationCap

} from "lucide-react";

function Sidebar(){
    const menuItems = [
        { name: "Dashboard", path: "/", icon: LayoutDashboard },
        { name: "Student", path: "/students", icon: Users },
        { name: "Attendance", path: "/attendance", icon: CalendarCheck },
        { name: "Courses", path: "/courses", icon: BookOpen },
        { name: "Results", path: "/results", icon: Award },
        { name: "Settings", path: "/settings", icon: Settings}

    ]

    return (
        <aside className="sidebar">

            <div className="brand">
                <GraduationCap size={30} />
                <h2>EduManage</h2>

              
            </div>

            <p className="menu-title">MAIN MENU</p>

            <nav>
                {menuItems.map(
                    (item) => {
                        const Icon = item.icon;


                        return (
                            <NavLink 
                            to={item.path}
                            key={item.name}
                            className={({isActive}) =>
                            isActive ? "menu-link active" : "menu-link"}
                            >
                                <Icon size={19} />
                                <span>{item.name}</span>


                            </NavLink>

                        )
                    }
                )}
            </nav>

            <div className="sidebar-footer">
                <p>EduManage v1.0</p>
                <small>Student Management System </small>
            </div>

        </aside>
    
    )
}
export default Sidebar;