import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { User, Mail, Check, X, ArrowLeft } from "lucide-react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function ManageApplications() {

    const { projectId } = useParams();
    const navigate = useNavigate();

    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [updatingId, setUpdatingId] = useState(null);

    // FETCH PROJECT APPLICATIONS
    useEffect(() => {
        fetchApplications();
    }, [projectId]);

    const fetchApplications = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get(
                `/applications/project/${projectId}`
            );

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

    // ACCEPT OR REJECT APPLICATION
    const handleStatusUpdate = async (applicationId, status) => {

        try {
            setUpdatingId(applicationId);
            setError("");
            setSuccess("");

            const response = await API.put(
                `/applications/${applicationId}/status`,
                { status }
            );

            setApplications((previousApplications) =>
                previousApplications.map((application) =>
                    application._id === applicationId
                        ? {
                            ...application,
                            status: response.data.application?.status || status
                        }
                        : application
                )
            );

            setSuccess(`Application ${status} successfully!`);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                `Failed to ${status.toLowerCase()} application`
            );
        } finally {
            setUpdatingId(null);
        }
    };

    // STATUS COLORS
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

                {/* BACK TO PROJECTS */}
                <div className="max-w-6xl mx-auto px-8 pt-6">

                    <button
                        onClick={() => navigate("/projects")}
                        className="flex items-center gap-2 text-slate-300 hover:text-white"
                    >
                        <ArrowLeft size={18} />
                        Back to Projects
                    </button>

                </div>

                {/* MAIN CONTENT */}
                <main className="max-w-6xl mx-auto px-8 py-12">

                    <h2 className="text-3xl font-bold mb-3">
                        Manage Applications
                    </h2>

                    <p className="text-slate-400 mb-8">
                        Review applicants and manage their project applications.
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

                            <User
                                size={50}
                                className="mx-auto text-blue-400 mb-4"
                            />

                            <h3 className="text-xl font-semibold mb-2">
                                No Applications Yet
                            </h3>

                            <p className="text-slate-400">
                                No students have applied for this project yet.
                            </p>

                        </div>
                    )}

                    {/* APPLICATION CARDS */}
                    {!loading && applications.length > 0 && (

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            {applications.map((application) => (

                                <div
                                    key={application._id}
                                    className="bg-slate-900 border border-slate-800 rounded-xl p-6"
                                >

                                    {/* APPLICANT NAME */}
                                    <h3 className="text-xl font-semibold mb-4">
                                        {application.applicant?.name || "Unknown Applicant"}
                                    </h3>

                                    {/* EMAIL */}
                                    <div className="flex items-center gap-3 text-slate-400 mb-3">

                                        <Mail size={18} />

                                        <span>
                                            {application.applicant?.email || "No email available"}
                                        </span>

                                    </div>

                                    {/* SKILLS */}
                                    <h4 className="font-semibold mt-5 mb-2">
                                        Skills
                                    </h4>

                                    <div className="flex flex-wrap gap-2 mb-5">

                                        {application.applicant?.skills?.length > 0 ? (

                                            application.applicant.skills.map((skill, index) => (

                                                <span
                                                    key={index}
                                                    className="bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full text-sm"
                                                >
                                                    {skill}
                                                </span>

                                            ))

                                        ) : (

                                            <p className="text-slate-500 text-sm">
                                                No skills added.
                                            </p>

                                        )}

                                    </div>

                                    {/* APPLICATION MESSAGE */}
                                    <h4 className="font-semibold mb-2">
                                        Application Message
                                    </h4>

                                    <p className="text-slate-400 mb-5">
                                        {application.message}
                                    </p>

                                    {/* STATUS */}
                                    <div className="flex justify-between items-center mb-6">

                                        <span className="text-slate-400">
                                            Status
                                        </span>

                                        <span
                                            className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusStyle(application.status)}`}
                                        >
                                            {application.status || "Pending"}
                                        </span>

                                    </div>

                                    {/* ACCEPT AND REJECT */}
                                    {application.status === "Pending" && (

                                        <div className="flex gap-3">

                                            <button
                                                onClick={() => handleStatusUpdate(application._id, "Accepted")}
                                                disabled={updatingId === application._id}
                                                className="flex items-center gap-2 bg-green-600 hover:bg-green-700 px-5 py-2 rounded-lg disabled:opacity-50"
                                            >
                                                <Check size={18} />
                                                Accept
                                            </button>

                                            <button
                                                onClick={() => handleStatusUpdate(application._id, "Rejected")}
                                                disabled={updatingId === application._id}
                                                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg disabled:opacity-50"
                                            >
                                                <X size={18} />
                                                Reject
                                            </button>

                                        </div>

                                    )}

                                    {updatingId === application._id && (
                                        <p className="text-blue-400 text-sm mt-3">
                                            Updating application...
                                        </p>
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

export default ManageApplications;