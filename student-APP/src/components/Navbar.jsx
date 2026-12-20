import { Bell, Search, UserCircle } from "lucide-react";

function Navbar(){

    return (
        <header className="navbar">

            <div>
                <h2>Welcome Back, Admin!</h2>
                <p>Here's what's happening today</p>

            </div>

            <div className="nav-actions">

                <button className="icon-btn" aria-label="Search">
                    <Search size={20}/>

                </button>

                
                <button className="icon-btn" aria-label="Notifications">
                    <Bell size={20}/>
                    
                </button>

                <div className="admin-profile">
                    <UserCircle size={35}/>

               <div>
                <strong>Admin</strong>
                <small>Administrator</small>
               </div>

                

 </div>
            </div>
        </header>
    )
}
export default Navbar;
