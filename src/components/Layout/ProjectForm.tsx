import { useState } from "react";

type ProjectFormProps = {
    setShowForm: (value:boolean) => void;
}

export default function ProjectForm({setShowForm}:ProjectFormProps){
    const [formData, setFormData ] = useState({
        name:"",company:"",description:"",deadline:"",status:"Not Started",
    });
    const handleChange = (e:React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>)=>{
        setFormData({
            ...formData,[e.target.name]:e.target.value,
        });
    };
    const handleSubmit = (e:React.FormEvent)=> {
        e.preventDefault();
        console.log(formData);
        setShowForm(false);
    };
    return (
        <div className="w-full">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold"> Add New Project</h2>
            </div>
            {/* Form fields will go here */}
            <form onSubmit={handleSubmit} className="space-y-2">
                {/*Project Name*/}
                <div>
                    <label className="block mb-2">Project Name *</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Enter project name"
                    required className="w-full p-3 rounded-xl border border-border bg-background" />
                </div>
                {/*Company*/}
                <div>
                    <label className="block mb-2">Company / Client</label>
                    <input type="text" name="company" value={formData.company} onChange={handleChange} placeholder="Enter company name"
                    className="w-full p-3 rounded-xl border border-border bg-background" />
                </div>
                {/*Description*/}
                <div>
                    <label className="block mb-2">Description *</label>
                    <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Describe your project..."
                    required rows={4} className="w-full p-3 rounded-xl border border-border bg-background resize-none"/>
                </div>
                {/*Deadline and Statue */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block mb-2">Deadline *</label>
                        <input type="date" name="deadline" value={formData.deadline} onChange={handleChange} required 
                        className="w-full p-3 rounded-xl border border-border bg-background" />
                    </div>
                    <div>
                        <label className="block mb-2">Status</label>
                        <select name="status" value={formData.status} onChange={handleChange} className="w-full p-3 rounded-xl border
                        border-border bg-background">
                            <option>Not Started</option>
                            <option>In Progress</option>
                            <option>On Hold</option>
                            <option>Completed</option>
                        </select>
                    </div>
                </div>
                {/*Buttons */}
                <div className="flex justify-end gap-3 mt-6">
                    <button type="button" onClick={()=> setShowForm(false)} className="bg-foreground text-surface py-2 px-5 rounded-xl">
                        cancel
                    </button>
                    <button type="submit" className="bg-foreground text-surface py-2 px-5 rounded-xl">
                        Save project
                    </button>
                </div>
            </form>
        </div>
    )
}