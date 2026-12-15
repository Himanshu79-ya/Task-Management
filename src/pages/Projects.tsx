import { Plus } from "lucide-react";
import ProjectCard from "../components/Layout/ProjectCard";
import ProjectForm from "../components/Layout/ProjectForm";
import { useState } from "react";

export default function Projects(){
    const [activeTab, setActiveTab ] = useState(0);
    const [showForm, setShowForm ] = useState(false);
    return(
        <div className="flex flex-col w-full h-full rounded-xl bg-secondary item-center px-2 py-2 gap-2">
            <h1 className="text-black text-2xl font-semibold select-none">Projects</h1>
            {showForm ? (
                <div className="flex-1 min-h-0 my-2 rounded-xl bg-surface p-4">
                    <ProjectForm  setShowForm={setShowForm} />
                </div>
            ):(
                <div className="flex flex-col flex-1 min-h-0">
                    <div className="flex justify-between items-center mb-3">
                        <div className="flex gap-4">
                            {["All","In Progress","Complete","On Hold"].map((item,index)=> (
                                <span key={index} onClick={()=> setActiveTab(index)}
                                className={`cursor-pointer border-b-4  pb-1 select-none ${activeTab === index ? "border-foreground":"border-transparent hover:border-primary"}`}>
                                    {item}
                                </span>
                            ))}
                        </div>
                        <button type="button" className="flex items-center justify-center gap-2 rounded-full bg-foreground px-4 py-2 
                            text-white hover:opacity-90" onClick={()=> setShowForm(true)}>
                            <Plus size={14} className="text-muted" />
                            <p className="text-xs font-medium no-underline select-none">New Project</p>
                        </button>
                    </div>
                    <div className="grid grid-cols-3 grid-rows-3 gap-10 flex-1 min-h-0 my-4">
                        <ProjectCard />
                        <ProjectCard />
                        <ProjectCard />
                    </div>
                </div>
            )}
        </div>
    )
}