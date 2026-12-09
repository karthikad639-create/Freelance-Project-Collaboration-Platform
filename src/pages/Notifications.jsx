import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Bell,
    Check,
    CheckCheck,
    Trash2,
    FolderKanban,
    ClipboardList,
    ExternalLink
} from "lucide-react";

import API from "../services/api";
import Navbar from "../components/Navbar";

function Notifications() {

    const navigate = useNavigate();

    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [processingId, setProcessingId] = useState(null);

    // FETCH NOTIFICATIONS
    const fetchNotifications = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/notifications");

            setNotifications(response.data.notifications || []);
            setUnreadCount(response.data.unreadCount || 0);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to load notifications"
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNotifications();
    }, []);

    // MARK ONE NOTIFICATION AS READ
    const handleMarkAsRead = async (notificationId) => {
        try {
            setProcessingId(notificationId);
            setError("");
            setSuccess("");

            await API.put(`/notifications/${notificationId}/read`);

            const selectedNotification = notifications.find(
                (notification) => notification._id === notificationId
            );

            setNotifications((previous) =>
                previous.map((notification) =>
                    notification._id === notificationId
                        ? { ...notification, isRead: true }
                        : notification
                )
            );

            if (selectedNotification && !selectedNotification.isRead) {
                setUnreadCount((previous) => Math.max(0, previous - 1));
            }

            setSuccess("Notification marked as read.");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to mark notification as read"
            );
        } finally {
            setProcessingId(null);
        }
    };

    // MARK ALL NOTIFICATIONS AS READ
    const handleMarkAllAsRead = async () => {
        try {
            setError("");
            setSuccess("");

            await API.put("/notifications/read-all");

            setNotifications((previous) =>
                previous.map((notification) => ({
                    ...notification,
                    isRead: true
                }))
            );

            setUnreadCount(0);
            setSuccess("All notifications marked as read.");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to mark all notifications as read"
            );
        }
    };

    // DELETE NOTIFICATION
    const handleDelete = async (notificationId) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this notification?"
        );

        if (!confirmDelete) return;

        try {
            setProcessingId(notificationId);
            setError("");
            setSuccess("");

            await API.delete(`/notifications/${notificationId}`);

            const deletedNotification = notifications.find(
                (notification) => notification._id === notificationId
            );

            setNotifications((previous) =>
                previous.filter(
                    (notification) => notification._id !== notificationId
                )
            );

            if (deletedNotification && !deletedNotification.isRead) {
                setUnreadCount((previous) => Math.max(0, previous - 1));
            }

            setSuccess("Notification deleted successfully.");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to delete notification"
            );
        } finally {
            setProcessingId(null);
        }
    };

    // NAVIGATE FROM NOTIFICATION
    const handleNotificationNavigation = async (notification) => {

        try {
            setError("");

            // Mark notification as read first
            if (!notification.isRead) {
                await API.put(`/notifications/${notification._id}/read`);

                setNotifications((previous) =>
                    previous.map((item) =>
                        item._id === notification._id
                            ? { ...item, isRead: true }
                            : item
                    )
                );

                setUnreadCount((previous) => Math.max(0, previous - 1));
            }

            // Get related project ID
            const projectId =
                notification.relatedProject?._id ||
                notification.relatedProject;

            // Navigate to Manage Applications for project applications
            if (notification.type === "project_application") {

                if (!projectId) {
                    setError("Project information is missing from this notification.");
                    return;
                }

                navigate(`/projects/${projectId}/applications`);
            }

            // Navigate to project details for other project notifications
            else if (projectId) {
                navigate(`/projects/${projectId}`);
            }

            else {
                setError("No navigation destination is available for this notification.");
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to open notification"
            );
        }
    };

    // NOTIFICATION ICON
    const getNotificationIcon = (type) => {

        if (type === "task_assigned" || type === "task_status_updated") {
            return <ClipboardList size={22} />;
        }

        if (type === "project_application") {
            return <FolderKanban size={22} />;
        }

        return <Bell size={22} />;
    };

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-slate-950 text-white">

                <main className="max-w-5xl mx-auto px-8 py-12">

                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">

                        <div>
                            <h2 className="text-3xl font-bold mb-2">
                                Notifications
                            </h2>

                            <p className="text-slate-400">
                                Stay updated on your projects and activities.
                            </p>
                        </div>

                        {unreadCount > 0 && (
                            <button
                                onClick={handleMarkAllAsRead}
                                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg"
                            >
                                <CheckCheck size={18} />
                                Mark All as Read
                            </button>
                        )}

                    </div>

                    {/* UNREAD COUNT */}
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 mb-6">
                        <p className="text-slate-400 text-sm">
                            Unread Notifications
                        </p>

                        <h3 className="text-3xl font-bold text-blue-400 mt-1">
                            {unreadCount}
                        </h3>
                    </div>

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
                        <p className="text-center text-slate-400 py-10">
                            Loading notifications...
                        </p>
                    )}

                    {/* EMPTY STATE */}
                    {!loading && notifications.length === 0 && !error && (
                        <div className="bg-slate-900 border border-slate-800 rounded-xl p-12 text-center">

                            <Bell
                                size={50}
                                className="mx-auto text-blue-400 mb-4"
                            />

                            <h3 className="text-xl font-semibold mb-2">
                                No Notifications
                            </h3>

                            <p className="text-slate-400">
                                You're all caught up! New updates will appear here.
                            </p>

                        </div>
                    )}

                    {/* NOTIFICATION LIST */}
                    {!loading && notifications.length > 0 && (

                        <div className="space-y-4">

                            {notifications.map((notification) => (

                                <div
                                    key={notification._id}
                                    className={`flex flex-col sm:flex-row sm:items-center justify-between gap-5 border rounded-xl p-6 ${
                                        notification.isRead
                                            ? "bg-slate-900 border-slate-800"
                                            : "bg-blue-950/30 border-blue-500/40"
                                    }`}
                                >

                                    <div className="flex items-start gap-4">

                                        <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400">
                                            {getNotificationIcon(notification.type)}
                                        </div>

                                        <div>

                                            <div className="flex items-center gap-2 mb-2">

                                                <h3 className="font-semibold">
                                                    {notification.type
                                                        ?.replaceAll("_", " ")
                                                        .replace(/\b\w/g, (letter) => letter.toUpperCase())}
                                                </h3>

                                                {!notification.isRead && (
                                                    <span className="w-2 h-2 bg-blue-400 rounded-full"></span>
                                                )}

                                            </div>

                                            <p className="text-slate-300 mb-2">
                                                {notification.message}
                                            </p>

                                            {notification.sender?.name && (
                                                <p className="text-slate-400 text-sm">
                                                    From: {notification.sender.name}
                                                </p>
                                            )}

                                            <p className="text-slate-500 text-xs mt-2">
                                                {new Date(
                                                    notification.createdAt
                                                ).toLocaleString()}
                                            </p>

                                            {/* VIEW APPLICATION BUTTON */}
                                            {notification.type === "project_application" && (
                                                <button
                                                    onClick={() =>
                                                        handleNotificationNavigation(notification)
                                                    }
                                                    className="flex items-center gap-2 mt-4 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-semibold"
                                                >
                                                    View Application
                                                    <ExternalLink size={16} />
                                                </button>
                                            )}

                                            {/* VIEW PROJECT BUTTON */}
                                            {notification.type !== "project_application" &&
                                                notification.relatedProject && (
                                                    <button
                                                        onClick={() =>
                                                            handleNotificationNavigation(notification)
                                                        }
                                                        className="flex items-center gap-2 mt-4 text-blue-400 hover:text-blue-300 text-sm"
                                                    >
                                                        View Project
                                                        <ExternalLink size={16} />
                                                    </button>
                                                )}

                                        </div>

                                    </div>

                                    <div className="flex items-center gap-3">

                                        {!notification.isRead && (
                                            <button
                                                onClick={() => handleMarkAsRead(notification._id)}
                                                disabled={processingId === notification._id}
                                                title="Mark as read"
                                                className="p-2 text-green-400 hover:bg-green-500/10 rounded-lg disabled:opacity-50"
                                            >
                                                <Check size={20} />
                                            </button>
                                        )}

                                        <button
                                            onClick={() => handleDelete(notification._id)}
                                            disabled={processingId === notification._id}
                                            title="Delete notification"
                                            className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg disabled:opacity-50"
                                        >
                                            <Trash2 size={20} />
                                        </button>

                                    </div>

                                </div>

                            ))}

                        </div>

                    )}

                </main>

            </div>
        </>
    );
}

export default Notifications;