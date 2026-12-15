import { Search, Bell, UserRound } from "lucide-react";

export default function Header(){
    return (
        <header className="flex w-full item-center justify-between gap-3 px-4 py-2">
            <div className="flex item-center gap-2 rounded-full border border-secondary bg-white px-3 py-2">
                <Search size={18} className="shrink-0 text-muted" />
                <input type="text" placeholder="Search or type a command..." 
                    className="w-64 bg-transparent text-sm outline-none placeholder:text-muted" 
                />
            </div>
            <div className="flex item-center gap-2">
                
                <button className="rounded-full border border-secondary p-2 text-foreground bg-surface hover:bg-foreground hover:text-surface">
                    <Bell size={17} />
                </button>
                <button className="rounded-full border border-secondary p-2 text-foreground bg-surface hover:bg-foreground hover:text-surface">
                    <UserRound size={17} /> 
                </button>
                
            </div>
        </header> 
    )
}