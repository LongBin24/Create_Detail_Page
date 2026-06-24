export default function Layout({
    children,
    analytics,
    team,
}:{
    children: React.ReactNode;
    analytics: React.ReactNode;
    team: React.ReactNode;
}
){
    return (
        <div className= "grid grid-cols-3 gap-4 p-10">
            <div className="main-content">{children}</div>
    
            <div className="flex gap-4 mt-10">
                <div className="border p-4 w-1/2">{analytics}</div>
                <div className="border p-4 w-1/2">{team}</div>
            </div>
        </div>
    )
}


//