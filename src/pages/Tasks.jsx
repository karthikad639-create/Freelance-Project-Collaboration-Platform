import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import {
    ClipboardList,
    Calendar,
    User,
    FolderKanban,
    RefreshCw,
    Plus,
    Trash2,
    Pencil
} from "lucide-react";

import API from "../services/api";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";

function Tasks() {
    const navigate = useNavigate();
    const { user } = useContext(AuthContext);

    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [updatingTask, setUpdatingTask] = useState(null);
    const [deletingTask, setDeletingTask] = useState(null);

    // FETCH MY TASKS
    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/tasks/my");

            setTasks(response.data.tasks || []);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to fetch tasks"
            );
        } finally {
            setLoading(false);
        }
    };

    // CHECK WHETHER CURRENT USER CAN MANAGE TASK
    const canManageTask = (task) => {
        const currentUserId = user?._id || user?.id;

        const projectOwnerId =
            task.project?.owner?._id ||
            task.project?.owner;

        return (
            user?.role === "admin" ||
            (
                currentUserId &&
                projectOwnerId &&
                String(currentUserId) === String(projectOwnerId)
            )
        );
    };

    // DELETE TASK
    const handleDeleteTask = async (taskId) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmDelete) return;

        try {
            setDeletingTask(taskId);

            await API.delete(`/tasks/${taskId}`);

            setTasks((previousTasks) =>
                previousTasks.filter(
                    (task) => task._id !== taskId
                )
            );

            alert("Task deleted successfully!");
        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Failed to delete task"
            );
        } finally {
            setDeletingTask(null);
        }
    };

    // UPDATE TASK STATUS
    const handleStatusChange = async (taskId, status) => {
        try {
            setUpdatingTask(taskId);

            const response = await API.put(
                `/tasks/${taskId}/status`,
                { status }
            );

            const updatedTask = response.data.task;

            setTasks((previousTasks) =>
                previousTasks.map((task) =>
                    task._id === taskId
                        ? updatedTask
                        : task
                )
            );
        } catch (err) {
            alert(
                err.response?.data?.message ||
                "Failed to update task status"
            );
        } finally {
            setUpdatingTask(null);
        }
    };

    // STATUS COLORS
    const getStatusColor = (status) => {
        switch (status) {
            case "Completed":
                return "text-green-400 bg-green-500/10";

            case "In Progress":
                return "text-blue-400 bg-blue-500/10";

            default:
                return "text-yellow-400 bg-yellow-500/10";
        }
    };

    return (
        <div className="min-h-screen bg-slate-950 text-white">

            {/* NAVBAR */}
            <Navbar />

            {/* MAIN CONTENT */}
            <main className="max-w-6xl mx-auto px-8 py-12">

                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-5 mb-10">

                    <div>
                        <h2 className="text-3xl font-bold mb-2">
                            My Tasks
                        </h2>

                        <p className="text-slate-400">
                            View and manage your assigned project tasks.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3">

                        <button
                            onClick={() => navigate("/create-task")}
                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition"
                        >
                            <Plus size={18} />
                            Create Task
                        </button>

                        <button
                            onClick={fetchTasks}
                            className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg"
                        >
                            <RefreshCw size={17} />
                            Refresh
                        </button>

                    </div>

                </div>

                {/* LOADING */}
                {loading && (
                    <div className="text-center py-16 text-slate-400">
                        Loading tasks...
                    </div>
                )}

                {/* ERROR */}
                {!loading && error && (
                    <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-5 rounded-xl">
                        {error}

                        <button
                            onClick={fetchTasks}
                            className="block mt-3 underline"
                        >
                            Try Again
                        </button>
                    </div>
                )}

                {/* EMPTY STATE */}
                {!loading && !error && tasks.length === 0 && (
                    <div className="text-center bg-slate-900 border border-slate-800 rounded-2xl p-12">

                        <ClipboardList
                            size={48}
                            className="mx-auto text-slate-500 mb-4"
                        />

                        <h3 className="text-xl font-semibold mb-2">
                            No Tasks Found
                        </h3>

                        <p className="text-slate-400 mb-5">
                            You don't have any assigned tasks yet.
                        </p>

                        <button
                            onClick={() => navigate("/create-task")}
                            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg transition"
                        >
                            <Plus size={18} />
                            Create Your First Task
                        </button>

                    </div>
                )}

                {/* TASK CARDS */}
                {!loading && !error && tasks.length > 0 && (

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {tasks.map((task) => (

                            <div
                                key={task._id}
                                className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500 transition"
                            >

                                <div className="flex items-start justify-between gap-4 mb-4">

                                    <div>
                                        <h3 className="text-xl font-bold mb-2">
                                            {task.title}
                                        </h3>

                                        <span className={`text-xs px-3 py-1 rounded-full ${getStatusColor(task.status)}`}>
                                            {task.status}
                                        </span>
                                    </div>

                                    <ClipboardList
                                        size={26}
                                        className="text-blue-400 shrink-0"
                                    />

                                </div>

                                <p className="text-slate-400 mb-5">
                                    {task.description || "No description available."}
                                </p>

                                {/* PROJECT */}
                                <div className="flex items-center gap-3 mb-4">

                                    <FolderKanban
                                        size={18}
                                        className="text-blue-400"
                                    />

                                    <div>
                                        <p className="text-xs text-slate-500">
                                            Project
                                        </p>

                                        <p className="text-sm text-slate-200">
                                            {task.project?.title || "Not available"}
                                        </p>
                                    </div>

                                </div>

                                {/* ASSIGNED TO */}
                                <div className="flex items-center gap-3 mb-4">

                                    <User
                                        size={18}
                                        className="text-purple-400"
                                    />

                                    <div>
                                        <p className="text-xs text-slate-500">
                                            Assigned To
                                        </p>

                                        <p className="text-sm text-slate-200">
                                            {task.assignedTo?.name || "Not available"}
                                        </p>
                                    </div>

                                </div>

                                {/* DEADLINE */}
                                <div className="flex items-center gap-3 mb-6">

                                    <Calendar
                                        size={18}
                                        className="text-yellow-400"
                                    />

                                    <div>
                                        <p className="text-xs text-slate-500">
                                            Deadline
                                        </p>

                                        <p className="text-sm text-slate-200">
                                            {task.deadline
                                                ? new Date(task.deadline).toLocaleDateString()
                                                : "Not specified"}
                                        </p>
                                    </div>

                                </div>

                                {/* UPDATE STATUS */}
                                <div className="border-t border-slate-800 pt-5">

                                    <label className="block text-sm font-semibold mb-2">
                                        Update Task Status
                                    </label>

                                    <select
                                        value={task.status}
                                        disabled={updatingTask === task._id}
                                        onChange={(e) =>
                                            handleStatusChange(
                                                task._id,
                                                e.target.value
                                            )
                                        }
                                        className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white outline-none focus:border-blue-500 disabled:opacity-50"
                                    >
                                        <option value="Pending">
                                            Pending
                                        </option>

                                        <option value="In Progress">
                                            In Progress
                                        </option>

                                        <option value="Completed">
                                            Completed
                                        </option>

                                    </select>

                                    {updatingTask === task._id && (
                                        <p className="text-blue-400 text-sm mt-2">
                                            Updating status...
                                        </p>
                                    )}

                                    {/* EDIT TASK BUTTON */}
                                    {canManageTask(task) && (
                                        <button
                                            onClick={() => navigate(`/edit-task/${task._id}`)}
                                            className="w-full mt-4 flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 py-3 rounded-lg transition"
                                        >
                                            <Pencil size={18} />
                                            Edit Task
                                        </button>
                                    )}

                                    {/* DELETE TASK BUTTON */}
                                    {canManageTask(task) && (
                                        <button
                                            onClick={() => handleDeleteTask(task._id)}
                                            disabled={deletingTask === task._id}
                                            className="w-full mt-4 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 disabled:opacity-50 px-4 py-3 rounded-lg transition"
                                        >
                                            <Trash2 size={18} />

                                            {deletingTask === task._id
                                                ? "Deleting..."
                                                : "Delete Task"}
                                        </button>
                                    )}

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </main>

        </div>
    );
}

export default Tasks;