type MonthViewProps = {
    currentDate: Date;
    selectedDate: Date;
    onDateSelect: (date: Date) => void;
};

export default function MonthView({
    currentDate,selectedDate, onDateSelect
}: MonthViewProps){
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    //First weekday of the month(Monday = 0)
    const firstDay = (new Date(year,month,1).getDay()+6)%7;
    //Number of days in the month
    const daysInMonth = new Date(year, month+1,0).getDate();
    //Total boxes (5 or 6 rows)
    const totalBoxes = Math.ceil((firstDay + daysInMonth)/7)*7;

    const monthName = currentDate.toLocaleDateString("en-US",{month:"long",year:"numeric"});
    //const today=new Date();
    return (
        <div className="w-full h-full min-h-0 p-3 flex flex-col overflow-hidden">
            <div className="mb-2 shrink-0 border rounded-lg px-1 py-1 w-fit">
                <h2 className="text-lg font-semibold text-foreground">{monthName}</h2>
            </div>
            {/*Weekdat heading */}
            <div className="grid grid-cols-7 gap-1.5 mb-1.5 shrink-0">
                {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(day => (
                    <div key={day} className="text-center text-sm font-semibold text-muted-foreground py-2">{day}</div>
                ))}
            </div>
            {/*Calendar dates */}
            <div className="grid grid-cols-7 gap-1.5 flex-1 min-h-0" style={{gridTemplateRows: `repeat(${totalBoxes /7},minmax(0,1fr))`}}>
                {Array.from({length:totalBoxes},(_,index)=>{
                    const dayNumber = index-firstDay+1;
                    //Enter date spaces
                    if(dayNumber <1 || dayNumber>daysInMonth){
                        return (
                            <div key={index} className="min-h-0 rounded-lg border border-gray-600/60 bg-muted/10"/>
                        );
                    }
                    const date= new Date(year, month, dayNumber);
                    const isSelected = selectedDate.toDateString() === date.toDateString();
                    const isToday = new Date().toDateString() === date.toDateString();
                    return (
                        <button key={index} onClick={()=> onDateSelect(date)} className={`min-h-0 h-full w-full overflow-hidden rounded-lg border p-2 flex flex-col
                            items-start text-left transition-all duration-200 ${isSelected ? "bg-primary/10 border-primary shadow-sm" : "bg-card border-border hover:bg-muted/70 hover:border-primary/40"}`}>
                                {/*Date number */}
                            <span className={`w-7 h-7 flex text-sm items-center justify-center rounded-full shrink-0 font-medium ${isToday ? "bg-primary text-primary-foreground": "text-foreground"}`}>{dayNumber}</span>
                            {/* Notes and tasks will go here later */}
                        </button>
                    );
                })}
            </div>
        </div>
    )
}