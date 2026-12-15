import { type LucideIcon } from "lucide-react";

interface StatCardProps{
    title:string;
    value:string;
    subtitle:string;
    icon:LucideIcon;
    iconColor:string;
}
export default function StatCard({title,value,subtitle,icon:Icon,iconColor}:StatCardProps){
        return(
            <div className="bg-white rounded-xl p-4 flex flex-col gap-2">
                <div className={`w-8 h-8 rounded-lg ${iconColor} flex items-center justify-center`}>
                    <Icon size={17} className="text-white" />
                </div>
                <div className="flex bg-white gap-2">
                    <p className="text-2xl font-semibold">{value}</p>
                    <p className="text-xs font-medium content-end pb-1">{title}</p>
                </div>
                <p className="text-xs text-muted-foreground">{subtitle}</p>
            </div>
        )
}