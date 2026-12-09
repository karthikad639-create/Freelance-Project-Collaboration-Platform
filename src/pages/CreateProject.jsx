import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

function CreateProject() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "",
        technologies: "",
        requiredSkills: "",
        teamSize: 2,
        deadline: ""
    });

    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await API.post("/projects", {
                ...formData,
                technologies: formData.technologies.split(",").map(item => item.trim()),
                requiredSkills: formData.requiredSkills.split(",").map(item => item.trim()),
                teamSize: Number(formData.teamSize)
            });

            alert("Project created successfully!");
            navigate("/projects");

        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to create project"
            );
        }
    };

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-6">

                <div className="w-full max-w-2xl bg-slate-900 p-8 rounded-2xl border border-slate-800">

                    <h1 className="text-3xl font-bold text-blue-400 mb-6">
                        Create New Project
                    </h1>

                    {error && (
                        <p className="text-red-400 mb-4">{error}</p>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">

                        {[
                            ["title", "Project Title"],
                            ["description", "Project Description"],
                            ["category", "Category"],
                            ["technologies", "Technologies (comma separated)"],
                            ["requiredSkills", "Required Skills (comma separated)"]
                        ].map(([name, label]) => (
                            <div key={name}>
                                <label className="block mb-2 text-slate-300">
                                    {label}
                                </label>

                                <input
                                    type="text"
                                    name={name}
                                    value={formData[name]}
                                    onChange={handleChange}
                                    required
                                    className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700 outline-none focus:border-blue-500"
                                />
                            </div>
                        ))}

                        <div>
                            <label className="block mb-2 text-slate-300">
                                Team Size
                            </label>

                            <input
                                type="number"
                                name="teamSize"
                                min="1"
                                value={formData.teamSize}
                                onChange={handleChange}
                                required
                                className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700"
                            />
                        </div>

                        <div>
                            <label className="block mb-2 text-slate-300">
                                Deadline
                            </label>

                            <input
                                type="date"
                                name="deadline"
                                value={formData.deadline}
                                onChange={handleChange}
                                required
                                className="w-full p-3 rounded-lg bg-slate-800 border border-slate-700"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-blue-600 hover:bg-blue-700 p-3 rounded-lg font-semibold"
                        >
                            Create Project
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate("/projects")}
                            className="w-full bg-slate-700 hover:bg-slate-600 p-3 rounded-lg"
                        >
                            Cancel
                        </button>

                    </form>

                </div>

            </div>
        </>
    );
}

export default CreateProject;