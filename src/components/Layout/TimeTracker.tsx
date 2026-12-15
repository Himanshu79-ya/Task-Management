import { Pause, Square } from "lucide-react";

export default function TimeTracker(){
    return(
        <div className="bg-neutral-900 rounded-xl p-4 text-white flex flex-col gap-3">
            {/* Header */}
            <div className="flex items-center justify-between">
                <p className="text-sm font-medium">Time Tracker</p>
                <div className="flex items-center gap-2">
                    <button className="bg-white text-neutral-900 rounded-full p-1.5">
                        <Pause size={14} />
                    </button>
                    <button className="bg-orange-600 text-white rounded-full p-1.5">
                        <Square size={12} fill="currentColor" />
                    </button>
                </div>
            </div>
            {/* Timer */}
            <div className="flex items-center justify-center flex-1">
                <div className="relative w-36 h-36 rounded-full border-[6px] border-neutral-700 border-t-oranger-500 
                border-l-orange-500 flex items-center justify-center">
                    <p className="text-3xl font-medium">40:38</p>
                </div>
            </div>
        </div>
    )
}