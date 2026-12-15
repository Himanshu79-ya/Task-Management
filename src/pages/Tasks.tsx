import { Plus } from "lucide-react";
import { useState } from "react";

export default function Tasks(){
    const [activeTab, setActiveTab ] = useState(0);
    return(
        <div className="flex flex-col w-full h-full rounded-xl bg-secondary item-center px-4 py-2 gap-2">
            <div className="flex justify-between">
                <h1 className="text-black text-2xl font-semibold select-none">Tasks</h1>
                <button type="button" className="flex items-center justify-center gap-2 rounded-full bg-foreground px-4 py-2 
                    text-white hover:opacity-90">
                    <Plus size={14} className="text-muted" />
                    <p className="text-xs font-medium no-underline select-none">Add New Task</p>
                </button>
            </div>
            <div>Manage and track all your tasks across projects</div>
            <div className="flex justify-between">
                <div className="flex gap-4">
                    {["All Tasks","Today","Upcoming","Completed"].map((item,index)=> (
                        <span key={index} onClick={()=> setActiveTab(index)}
                        className={`cursor-pointer flex text-sm font-medium no-underline gap-3 select-none item-center justify-center px-2 py-1 rounded-full bg-background  select-none ${activeTab === index ? "bg-foreground text-white":" "}`}>
                            {item}
                            <div className="flex justify-center items-center bg-secondary rounded-full text-xs">8</div>
                        </span>
                    ))}
                </div>
                <div className="flex item-center justify-center text-sm font-medium no-underline select-none px-2 py-1 rounded-full bg-background ">Sort by: Due Date</div>
            </div>
            <div className="flex-1 grid grid-cols-[2fr_1fr] min-h-0 gap-3 py-2">
                    <div className="bg-white rounded-xl">

                    </div>
                    <div className="grid grid-rows-3 gap-3 min-h-0">
                        <div className="bg-white rounded-xl"></div>
                        <div className="bg-white rounded-xl"></div>
                        <div className="bg-white rounded-xl"></div>
                    </div>    
            </div>
        </div>
    )
}