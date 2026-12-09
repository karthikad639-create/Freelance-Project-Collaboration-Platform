import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import CreateProject from "./pages/CreateProject";
import ProjectDetails from "./pages/ProjectDetails";
import MyApplications from "./pages/MyApplications";
import ManageApplications from "./pages/ManageApplications";
import EditProject from "./pages/EditProject";
import Teams from "./pages/Teams";
import Tasks from "./pages/Tasks";
import Progress from "./pages/Progress";
import CreateTask from "./pages/CreateTask";
import EditTask from "./pages/EditTask";
import Profile from "./pages/Profile";
import FindTeammates from "./pages/FindTeammates";
import RecommendedProjects from "./pages/RecommendedProjects";
import Notifications from "./pages/Notifications";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Navigate to="/login" />} />

                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                <Route path="/dashboard" element={<Dashboard />} />

                <Route path="/projects" element={<Projects />} />
                <Route path="/create-project" element={<CreateProject />} />
                <Route path="/projects/:id" element={<ProjectDetails />} />
                <Route path="/projects/:id/edit" element={<EditProject />} />

                <Route
                    path="/projects/:projectId/applications"
                    element={<ManageApplications />}
                />

                <Route
                    path="/my-applications"
                    element={<MyApplications />}
                />

                <Route path="/teams" element={<Teams />} />
                <Route path="/tasks" element={<Tasks />} />
                <Route path="/progress" element={<Progress />} />

                <Route path="/create-task" element={<CreateTask />} />
                <Route path="/edit-task/:id" element={<EditTask />} />

                <Route path="/profile" element={<Profile />} />
                <Route path="/find-teammates" element={<FindTeammates />} />

                <Route
                    path="/recommended-projects"
                    element={<RecommendedProjects />}
                />

                <Route
                    path="/notifications"
                    element={<Notifications />}
                />
                
            </Routes>
        </BrowserRouter>
    );
}

export default App;