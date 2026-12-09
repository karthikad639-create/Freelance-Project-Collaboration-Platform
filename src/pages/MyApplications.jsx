import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, FileText, Trash2 } from "lucide-react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function MyApplications() {

    const navigate = useNavigate();

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [withdrawingId, setWithdrawingId] = useState(null);

    // FETCH MY APPLICATIONS
    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/applications/my");

            setApplications(response.data.applications || []);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to load applications"
            );
        } finally {
            setLoading(false);
        }
    };

    // WITHDRAW APPLICATION
    const handleWithdraw = async (applicationId) => {

        const confirmWithdraw = window.confirm(
            "Are you sure you want to withdraw this application?"
        );

        if (!confirmWithdraw) return;

        try {
            setWithdrawingId(applicationId);
            setError("");
            setSuccess("");

            const response = await API.delete(
                `/applications/${applicationId}`
            );

            setApplications((previousApplications) =>
                previousApplications.filter(
                    (application) => application._id !== applicationId
                )
            );

            setSuccess(
                response.data.message || "Application withdrawn successfully"
            );

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to withdraw application"
            );
        } finally {
            setWithdrawingId(null);
        }
    };

    // STATUS COLOR
    const getStatusStyle = (status) => {

        if (status === "Accepted") {
            return "bg-green-500/20 text-green-400";
        }

        if (status === "Rejected") {
            return "bg-red-500/20 text-red-400";
        }

        return "bg-yellow-500/20 text-yellow-400";
    };

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-slate-950 text-white">

                {/* BACK TO DASHBOARD */}
                <div className="max-w-6xl mx-auto px-8 pt-6">

                    <button
                        onClick={() => navigate("/dashboard")}
                        className="flex items-center gap-2 text-slate-300 hover:text-white"
                    >
                        <ArrowLeft size={18} />
                        Dashboard
                    </button>

                </div>

                {/* MAIN CONTENT */}
                <main className="max-w-6xl mx-auto px-8 py-12">

                    <h2 className="text-3xl font-bold mb-3">
                        My Applications
                    </h2>

                    <p className="text-slate-400 mb-8">
                        View and manage the applications you have submitted.
                    </p>

                    {/* SUCCESS MESSAGE */}
                    {success && (
                        <div className="bg-green-500/10 border border-green-500/30 text-green-400 p-4 rounded-lg mb-6">
                            {success}
                        </div>
                    )}

                    {/* ERROR MESSAGE */}
                    {error && (
                        <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-lg mb-6">
                            {error}
                        </div>
                    )}

                    {/* LOADING */}
                    {loading && (
                        <p className="text-center text-slate-400">
                            Loading applications...
                        </p>
                    )}

                    {/* EMPTY STATE */}
                    {!loading && applications.length === 0 && !error && (

                        <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center">

                            <FileText
                                size={50}
                                className="mx-auto text-blue-400 mb-4"
                            />

                            <h3 className="text-xl font-semibold mb-2">
                                No Applications Found
                            </h3>

                            <p className="text-slate-400 mb-6">
                                You haven't applied for any projects yet.
                            </p>

                            <button
                                onClick={() => navigate("/projects")}
                                className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg"
                            >
                                Explore Projects
                            </button>

                        </div>
                    )}

                    {/* APPLICATION LIST */}
                    {!loading && applications.length > 0 && (

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            {applications.map((application) => (

                                <div
                                    key={application._id}
                                    className="bg-slate-900 border border-slate-800 rounded-xl p-6"
                                >

                                    {/* PROJECT TITLE */}
                                    <h3 className="text-xl font-semibold mb-2">
                                        {application.project?.title || "Unknown Project"}
                                    </h3>

                                    {/* CATEGORY */}
                                    <p className="text-blue-400 text-sm mb-5">
                                        {application.project?.category || "General"}
                                    </p>

                                    {/* APPLICATION MESSAGE */}
                                    <h4 className="font-semibold mb-2">
                                        Your Message
                                    </h4>

                                    <p className="text-slate-400 mb-5">
                                        {application.message}
                                    </p>

                                    {/* STATUS */}
                                    <div className="flex justify-between items-center mb-6">

                                        <span className="text-slate-400">
                                            Application Status
                                        </span>

                                        <span
                                            className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusStyle(application.status)}`}
                                        >
                                            {application.status || "Pending"}
                                        </span>

                                    </div>

                                    {/* DEADLINE */}
                                    {application.project?.deadline && (

                                        <p className="text-slate-400 text-sm mb-5">
                                            Deadline:{" "}
                                            {new Date(
                                                application.project.deadline
                                            ).toLocaleDateString()}
                                        </p>

                                    )}

                                    {/* WITHDRAW BUTTON */}
                                    {application.status === "Pending" && (

                                        <button
                                            onClick={() => handleWithdraw(application._id)}
                                            disabled={withdrawingId === application._id}
                                            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg disabled:opacity-50"
                                        >

                                            <Trash2 size={18} />

                                            {withdrawingId === application._id
                                                ? "Withdrawing..."
                                                : "Withdraw Application"}

                                        </button>

                                    )}

                                </div>

                            ))}

                        </div>

                    )}

                </main>

            </div>
        </>
    );
}

export default MyApplications;