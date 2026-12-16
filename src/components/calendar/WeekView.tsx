type WeekViewProps = {
    currentDate: Date;
    selectedDate: Date;
    onDateSelect: (date: Date) => void;
};

export default function WeekView({
    currentDate, selectedDate, onDateSelect
}: WeekViewProps){
    //Find Monday on current week
    const startOfWeek = new Date(currentDate);
    const day=(startOfWeek.getDay()+6)%7;
    startOfWeek.setDate(startOfWeek.getDate()-day);
    startOfWeek.setHours(0,0,0,0);

    const weekDates = Array.from({length:7},(_,i)=>{
        const date= new Date(startOfWeek);
        date.setDate(startOfWeek.getDate()+i);
        return date;
    });
    const formatDate = (date:Date) => date.toLocaleDateString("en-Us",{month: "short",day:"numeric"});
    const weekLabel= `${formatDate(weekDates[0])}-${formatDate(weekDates[6])},${weekDates[6].getFullYear()}`;
    const today = new Date();
    return (
        <div className="w-full h-full min-h-0 flex flex-col p-3 overflow-hidden">
            {/*Week heading */}
            <div className="w-fit shrink-0 mb-3 border border-gray-200/60 rounded-lg px-3 py-2 bg-gray-50/30">
                <h2 className="text-lg font-semibold">{weekLabel}</h2>
            </div>
            {/*Seven day columns */}
            <div className="grid grid-cols-7 gap-2 flex-1 min-h-0">
                {weekDates.map((date)=>{
                    const isSelected = selectedDate.toDateString() === date.toDateString();
                    const isToday = today.toDateString() === date.toDateString();
                    return (
                        <div key={date.toISOString()} className={`min-h-0 min-w-0 flex-flex-col rounded-xl border overflow-hidden transition-colors ${
                            isSelected ? "border-primary bg-primary/5": "border-gray-200/70 bg-card"
                        }`}>
                            {/*Day header */}
                            <button onClick={()=> onDateSelect(date)} className="shrink-0 flex flex-col items-center gap-2 p-2 border-b border-border
                            hover:bg-muted/50 transition-colors">
                                <span className="text-xs font-medium text-muted-foreground">
                                    {date.toLocaleDateString("en-US",{weekday: "short"})}
                                </span>
                                <span className={`w-8 h-8 flex items-center justify-center rounded-full text-sm font-semibold ${
                                    isToday ? "bg-primary text-primary-foreground":isSelected ? "bg-primary/15 text-primary" : "text-foreground"
                                }`}>{date.getDate()}</span>
                            </button>
                            {/*Day content */}
                            <button onClick={()=> onDateSelect(date)} className="flex-1 min-h-0 p-2 text-left hover:bg-muted/40 transition-colors">
                                <span className="text-xs text-muted-foreground">+Add note</span>
                            </button>
                        </div>
                    );
                })}
            </div>
        </div>
    )
}