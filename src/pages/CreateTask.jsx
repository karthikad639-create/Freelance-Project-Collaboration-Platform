import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ClipboardList } from "lucide-react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function CreateTask() {
    const navigate = useNavigate();

    const [projects, setProjects] = useState([]);
    const [teams, setTeams] = useState([]);
    const [members, setMembers] = useState([]);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        projectId: "",
        teamId: "",
        assignedTo: "",
        priority: "Medium",
        deadline: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        try {
            const response = await API.get("/projects");
            setProjects(response.data.projects || response.data.data || []);
        } catch (error) {
            setError(error.response?.data?.message || "Failed to load projects");
        }
    };

    const handleProjectChange = async (e) => {
        const projectId = e.target.value;

        setFormData({
            ...formData,
            projectId,
            teamId: "",
            assignedTo: ""
        });

        setTeams([]);
        setMembers([]);

        if (!projectId) return;

        try {
            const response = await API.get(`/teams/project/${projectId}`);
            const team = response.data.team;

            if (team) {
                setTeams([team]);
                setMembers(team.members || []);

                setFormData(prev => ({
                    ...prev,
                    projectId,
                    teamId: team._id,
                    assignedTo: ""
                }));
            }
        } catch (error) {
            setError(error.response?.data?.message || "Failed to load team");
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            await API.post("/tasks", formData);

            alert("Task Created Successfully!");
            navigate("/tasks");
        } catch (error) {
            setError(error.response?.data?.message || "Failed to create task");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-slate-950 text-white p-8">

                <div className="max-w-3xl mx-auto">

                    <button
                        onClick={() => navigate("/tasks")}
                        className="flex items-center gap-2 text-slate-400 hover:text-white mb-8"
                    >
                        <ArrowLeft size={20} />
                        Back to Tasks
                    </button>

                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">

                        <div className="flex items-center gap-3 mb-8">
                            <ClipboardList size={32} className="text-blue-400" />
                            <div>
                                <h1 className="text-3xl font-bold">Create New Task</h1>
                                <p className="text-slate-400 mt-1">
                                    Assign tasks to your project team members.
                                </p>
                            </div>
                        </div>

                        {error && (
                            <div className="bg-red-500/10 border border-red-500 text-red-400 p-3 rounded-lg mb-5">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-5">

                            <div>
                                <label className="block mb-2 text-sm text-slate-300">
                                    Task Title
                                </label>
                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    required
                                    minLength={3}
                                    maxLength={100}
                                    placeholder="Enter task title"
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 outline-none focus:border-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block mb-2 text-sm text-slate-300">
                                    Description
                                </label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    required
                                    maxLength={1000}
                                    rows="4"
                                    placeholder="Describe the task"
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 outline-none focus:border-blue-500"
                                />
                            </div>

                            <div>
                                <label className="block mb-2 text-sm text-slate-300">
                                    Project
                                </label>
                                <select
                                    value={formData.projectId}
                                    onChange={handleProjectChange}
                                    required
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3"
                                >
                                    <option value="">Select Project</option>
                                    {projects.map(project => (
                                        <option key={project._id} value={project._id}>
                                            {project.title}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block mb-2 text-sm text-slate-300">
                                    Team
                                </label>
                                <select
                                    value={formData.teamId}
                                    disabled
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 disabled:opacity-70"
                                >
                                    <option value="">
                                        {teams.length ? "Team selected" : "Select a project first"}
                                    </option>
                                    {teams.map(team => (
                                        <option key={team._id} value={team._id}>
                                            {team.teamName}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block mb-2 text-sm text-slate-300">
                                    Assign To
                                </label>
                                <select
                                    name="assignedTo"
                                    value={formData.assignedTo}
                                    onChange={handleChange}
                                    required
                                    disabled={!members.length}
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 disabled:opacity-50"
                                >
                                    <option value="">Select Team Member</option>
                                    {members.map(member => (
                                        <option key={member._id} value={member._id}>
                                            {member.name} ({member.email})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block mb-2 text-sm text-slate-300">
                                    Priority
                                </label>
                                <select
                                    name="priority"
                                    value={formData.priority}
                                    onChange={handleChange}
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3"
                                >
                                    <option value="Low">Low</option>
                                    <option value="Medium">Medium</option>
                                    <option value="High">High</option>
                                </select>
                            </div>

                            <div>
                                <label className="block mb-2 text-sm text-slate-300">
                                    Deadline
                                </label>
                                <input
                                    type="date"
                                    name="deadline"
                                    value={formData.deadline}
                                    onChange={handleChange}
                                    min={new Date().toISOString().split("T")[0]}
                                    required
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 py-3 rounded-lg font-semibold transition"
                            >
                                {loading ? "Creating Task..." : "Create Task"}
                            </button>

                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}

export default CreateTask;