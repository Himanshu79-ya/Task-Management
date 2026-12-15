import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
 
export default function AppLayout(){
    return (
        <div className="grid h-dvh grid-cols-5 grid-rows-10 gap-3 min-h-screen w-full p-3 overflow-hidden">
            <div className="row-span-10 col-start-1 bg-[var(--color-secondary)] rounded-xl flex items-center justify-center">
                <Sidebar />
            </div>
            <div className="col-start-2 col-span-4 row-start-1 row-span-1 bg-[var(--color-secondary)] rounded-xl flex items-center justify-center">
                <Header />
            </div>
            <div className="col-start-2 col-span-4 row-start-2 row-span-9 bg-[var(--color-secondary)] rounded-xl items-center flex justify-center">
                <Outlet />
            </div>
        </div>
    )
}