import DayView from "@/components/calendar/DayView";
import MonthView from "@/components/calendar/MonthView";
import WeekView from "@/components/calendar/WeekView";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";


export default function  Calendar(){
    const [view, setView ] = useState<"month" | "week" | "day">("month");
    const [ currentDate, setCurrentDate ] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());
    const navigate = (direction:number)=> {
        const date= new Date(currentDate);
        if(view === "month"){
            date.setMonth(date.getMonth()+direction);
        }else if(view === "week"){
            date.setDate(date.getDate()+direction*7);
        }else{
            date.setDate(date.getDate()+direction);
        }
        setCurrentDate(date);
    }
    const viewButtonClass = (selected:boolean)=>
        `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 
        ${
            selected 
            ? "bg-foreground text-background shadow-sm" 
            : "bg-transparent text-muted-foreground hover:bg-primary hover:text-foreground"
        }
        `;
    return (
        <div className="flex flex-col w-full h-full">
            {/*Header */}
            <div className="flex items-center justify-between gap-3 px-3 py-2">
                <div className="flex gap-3 items-center">
                    <CalendarDays size={36} className="text-muted-foreground"/>
                    <div>
                        <h1 className="text-foreground text-2xl font-semibold select-none">Calendar</h1>
                        <p className="text-xs text-foreground font-medium no-underline select-none">Plan your schedule and keep track of your tasks.</p>
                    </div>
                </div>
                
                <div className="flex items-center justify-between gap-4">
                    {/*View Selector*/}
                    <div className="flex border rounded-xl">
                        <button onClick={()=> setView("month")} className={viewButtonClass(view === "month")}>Month</button>
                        <button onClick={()=> setView("week")} className={viewButtonClass(view === "week")}>Week</button>
                        <button onClick={()=> setView("day")} className={viewButtonClass(view === "day")}>Day</button>
                    </div>
                    {/*Navigation Arrows*/}
                    <div className="flex gap-2">
                        <button className="flex items-center justify-center border rounded-full px-3 py-1 hover:bg-primary transition-colors" onClick={()=> navigate(-1)}>
                            <ChevronLeft />
                        </button>
                        <button className="flex items-center justify-center border rounded-full px-3 py-1 hover:bg-primary transition-colors" onClick={()=> navigate(1)}>
                            <ChevronRight />
                        </button>
                    </div>
                </div>
            </div>
            {/*Calender Content*/}
            <div className="flex-1 min-h-0 m-2 bg-surface rounded-xl overflow-hidden">
                {view==="month" && (
                    <MonthView currentDate={currentDate} selectedDate={selectedDate} onDateSelect={setSelectedDate} />
                )}
                {view==="week" && (
                    <WeekView currentDate={currentDate} selectedDate={selectedDate} onDateSelect={setSelectedDate} />
                )}
                {view==="day" && (
                    <DayView currentDate={currentDate} selectedDate={selectedDate} />
                )}
            </div>

        </div>
    )
}