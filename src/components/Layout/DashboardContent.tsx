import StatCard from "./StatCard";
import {BriefcaseBusiness, CheckCheck, Hourglass, CalendarDays } from "lucide-react";
import ProductivityTrends from "./ProductivityTrends";
import TimeTracker from "./TimeTracker";
import { ChevronLeft, ChevronRight } from "lucide-react";
export default function DashboardContent(){
    return (
        <div className="flex flex-col w-full h-full rounded-xl bg-secondary item-center px-4 py-2 gap-2">
            {/*Greeting */}
            <div className="items-center bg-secondary py-2 px-2 gap-2">
                <p className="text-black text-2xl font-medium">Hello, Alex!</p>
                <p className="text-foreground text-xs">Here's your weekly overview</p>
            </div>
            
            <div className="grid grid-cols-[2.5fr_0.8fr] gap-2 flex-1 min-h-0 ">
                {/*left section*/}
                <div className="grid grid-cols-4 grid-rows-[0.75fr_1fr_1.1fr] gap-2 min-h-0">
                    {/*stats */}
                    <StatCard title="Projects" value="12" subtitle="In Progress" icon={BriefcaseBusiness} iconColor="bg-neutral-900" />
                    <StatCard title="Tasks" value="48" subtitle="Completed" icon={CheckCheck} iconColor="bg-violet-600" />
                    <StatCard title="Focus Hours" value="18h" subtitle="This week" icon={Hourglass} iconColor="bg-muted" />
                    <StatCard title="Active Time" value="12 days" subtitle="Activity streak" icon={CalendarDays} iconColor="bg-amber-500" />
                    {/*Productivity trend */}
                    <div className="col-span-4 row-span-1 bg-white rounded-xl">
                        <ProductivityTrends />
                    </div>
                    {/*Bottom section */}
                    <div className="col-span-2 row-span-1 bg-white rounded-xl">
                        <TimeTracker />
                    </div>
                    {/*Reminder */}
                    <div className="col-span-2 row-span-1 bg-white rounded-xl">
                        <div className="rounded-xl p-4 flex flex-col gap-3">
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="text-md font-semibold">Reminders</p>
                                    <p className="text-xs font-medium text-primary">what's coming up next:</p>
                                </div>
                                {/* Arrow buttons */}
                                <div className="flex items-center gap-2">
                                    <button className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition">
                                        <ChevronLeft size={16} strokeWidth={1.8} />
                                    </button>
                                    <button className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition">
                                        <ChevronRight size={16} strokeWidth={1.8} />
                                    </button>
                                </div>
                            </div>
                            <div className="rounded-xl p-4 gap-3 bg-primary"></div>
                        </div>
                    </div>
                </div>
                {/*Right section */}
                <div className="col-span-1 grid grid-rows-2 gap-3">
                    <div className="bg-white rounded-xl"></div>
                    <div className="bg-white rounded-xl"></div>
                </div>
            </div>
        </div>
    )
}