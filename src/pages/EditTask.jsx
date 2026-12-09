import { useEffect, useState, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    ArrowLeft,
    Save,
    ClipboardList
} from "lucide-react";

import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";

function EditTask() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);

    const [task, setTask] = useState(null);
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        assignedTo: "",
        priority: "Medium",
        deadline: ""
    });

    // FETCH TASK DETAILS
    useEffect(() => {
        const fetchTask = async () => {
            try {
                setLoading(true);

                const response = await API.get("/tasks/my");

                const foundTask = response.data.tasks.find(
                    (item) => item._id === id
                );

                if (!foundTask) {
                    setError("Task not found.");
                    return;
                }

                const currentUserId = user?._id || user?.id;
                const ownerId =
                    foundTask.project?.owner?._id ||
                    foundTask.project?.owner;

                if (
                    user?.role !== "admin" &&
                    String(currentUserId) !== String(ownerId)
                ) {
                    setError("Only the project owner can edit this task.");
                    return;
                }

                setTask(foundTask);

                setFormData({
                    title: foundTask.title || "",
                    description: foundTask.description || "",
                    assignedTo: foundTask.assignedTo?._id || "",
                    priority: foundTask.priority || "Medium",
                    deadline: foundTask.deadline
                        ? new Date(foundTask.deadline)
                            .toISOString()
                            .split("T")[0]
                        : ""
                });

                // FETCH TEAM MEMBERS
                const teamResponse = await API.get(
                    `/teams/project/${foundTask.project?._id}`
                );

                const team = teamResponse.data.team;

                setMembers(team?.members || []);

            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    "Failed to load task details."
                );
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchTask();
        }
    }, [id, user]);

    // HANDLE INPUT
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // UPDATE TASK
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setError("");

            await API.put(`/tasks/${id}`, formData);

            alert("Task updated successfully!");

            navigate("/tasks");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to update task."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center">
                    Loading task details...
                </div>
            </>
        );
    }

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-slate-950 text-white">

                {/* MAIN CONTENT */}
                <main className="max-w-3xl mx-auto px-6 py-12">

                    <button
                        onClick={() => navigate("/tasks")}
                        className="flex items-center gap-2 text-slate-400 hover:text-white mb-8"
                    >
                        <ArrowLeft size={18} />
                        Back to Tasks
                    </button>

                    <div className="flex items-center gap-3 mb-8">

                        <ClipboardList
                            size={32}
                            className="text-blue-400"
                        />

                        <div>
                            <h2 className="text-3xl font-bold">
                                Edit Task
                            </h2>

                            <p className="text-slate-400">
                                Update your project task details.
                            </p>
                        </div>

                    </div>

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-lg mb-6">
                            {error}
                        </div>
                    )}

                    {task && !error && (

                        <form
                            onSubmit={handleSubmit}
                            className="bg-slate-900 border border-slate-800 rounded-2xl p-8 space-y-6"
                        >

                            {/* TITLE */}
                            <div>
                                <label className="block text-sm font-semibold mb-2">
                                    Task Title
                                </label>

                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 outline-none focus:border-blue-500"
                                />
                            </div>

                            {/* DESCRIPTION */}
                            <div>
                                <label className="block text-sm font-semibold mb-2">
                                    Description
                                </label>

                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows="4"
                                    required
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 outline-none focus:border-blue-500"
                                />
                            </div>

                            {/* ASSIGNED MEMBER */}
                            <div>
                                <label className="block text-sm font-semibold mb-2">
                                    Assigned Team Member
                                </label>

                                <select
                                    name="assignedTo"
                                    value={formData.assignedTo}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 outline-none focus:border-blue-500"
                                >
                                    <option value="">
                                        Select Member
                                    </option>

                                    {members.map((member) => (
                                        <option
                                            key={member._id}
                                            value={member._id}
                                        >
                                            {member.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* PRIORITY */}
                            <div>
                                <label className="block text-sm font-semibold mb-2">
                                    Priority
                                </label>

                                <select
                                    name="priority"
                                    value={formData.priority}
                                    onChange={handleChange}
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 outline-none focus:border-blue-500"
                                >
                                    <option value="Low">Low</option>
                                    <option value="Medium">Medium</option>
                                    <option value="High">High</option>
                                </select>
                            </div>

                            {/* DEADLINE */}
                            <div>
                                <label className="block text-sm font-semibold mb-2">
                                    Deadline
                                </label>

                                <input
                                    type="date"
                                    name="deadline"
                                    value={formData.deadline}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 outline-none focus:border-blue-500"
                                />
                            </div>

                            {/* SUBMIT */}
                            <button
                                type="submit"
                                disabled={saving}
                                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 py-3 rounded-lg font-semibold transition"
                            >
                                <Save size={18} />

                                {saving ? "Saving..." : "Save Changes"}
                            </button>

                        </form>

                    )}

                </main>

            </div>
        </>
    );
}

export default EditTask;