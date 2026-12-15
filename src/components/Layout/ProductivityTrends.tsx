const weeklyData=[
    {day:"S",hours:1,height:"25%"},
    {day:"M",hours:4,height:"85%"},
    {day:"T",hours:2,height:"55%"},
    {day:"W",hours:5,height:"100%"},
    {day:"T",hours:3,height:"70%"},
    {day:"F",hours:4,height:"90%"},
    {day:"S",hours:1,height:"25%"},
]
export default function ProductivityTrends(){
    return(
        <div className="bg-white rounded-xl p-4 flex flex-col gap-3">
            {/*Header */}
            <div>
                <p className="text-sm font-medium">Productivity Trends</p>
                <p className="text-xs text-muted-foreground">Daily focus hours</p>
            </div>
            {/*Main Content */}
            <div className="flex items-center gap-16 flex-1">
                {/*Weekly hours */}
                <div className="bg-secondary rounded-lg p-3">
                    <p className="text-2xl font-semibold">18h</p>
                    <p className="text-xs text-muted-foreground">logged this week</p>
                    <p className="text-xs text-green-600 mt-1">12% vs last week</p>
                </div>
                {/* Chart */}
                <div className="flex-1 max-w-[380px] flex flex-col gap-2">
                    {/* Bars */}
                    <div className="flex items-end justify-center gap-3 h-24">
                        {weeklyData.map((item,index)=>(
                            <div key={index} className="flex-1 flex justify-center items-end h-full">
                                <div className={`w-10 rounded-full ${index===3?"bg-violet-600":index===4?
                                "bg-[repeating-linear-gradient(135deg,#c4b5fd_0px,#c4b5fd_2px,transparent_2px,transparent_5px)]":
                                index===1 || index===5?"bg-violet-400":"bg-violet-200"}`} style={{height:item.height}} />
                            </div>
                        ))}
                    </div>
                    {/* Day Labels */}
                    <div className="flex justify-between gap-2">
                        {weeklyData.map((item,index)=>(
                            <p key={index} className="flex-1 text-center text-xs text-muted-foreground">
                                {item.day}
                            </p>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}