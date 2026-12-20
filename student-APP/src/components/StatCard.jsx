function StatCard({ title, value, icon: Icon, color, change }){

    return(
        <div className="stat-card">
            <div className="stat-top">
                <div>
                    <p>{title}</p>
                    <h2>{value}</h2>
                </div>

                <div className="stat-icon" style={{backgroundColor: color}}>

                    <Icon size={24} color="white"/>

                </div>


            </div>
            <p className= "stat-change">{change}</p>

        </div>
    )
}

export default StatCard;