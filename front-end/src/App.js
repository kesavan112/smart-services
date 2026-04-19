import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ProviderDashboard from "./pages/ProviderDashboard";

import Services from "./pages/Services";
import BookService from "./pages/BookService";
import Feedback from "./pages/Feedback";
import AdminFeedback from "./pages/AdminFeedback";
import Unauthorized from "./pages/Unauthorized";
import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* DEFAULT (Show Register First) */}
        <Route path="/" element={<Navigate to="/register" />} />

        {/* PUBLIC */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* USER */}
        <Route
          path="/user"
          element={
            <ProtectedRoute allowedRoles={["User"]}>
              <UserDashboard />
            </ProtectedRoute>
          }
        />

        {/* SERVICES */}
        <Route
          path="/services"
          element={
            <ProtectedRoute allowedRoles={["User"]}>
              <Services />
            </ProtectedRoute>
          }
        />

        {/* BOOK SERVICE */}
        <Route
          path="/book"
          element={
            <ProtectedRoute allowedRoles={["User"]}>
              <BookService />
            </ProtectedRoute>
          }
        />

        {/* FEEDBACK */}
        <Route
          path="/feedback"
          element={
            <ProtectedRoute allowedRoles={["User"]}>
              <Feedback />
            </ProtectedRoute>
          }
        />

        {/* ADMIN */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* PROVIDER */}
        <Route
          path="/provider"
          element={
            <ProtectedRoute allowedRoles={["Provider"]}>
              <ProviderDashboard />
            </ProtectedRoute>
          }
        />
        <Route
         path="/admin-feedback"
                 element={
                <ProtectedRoute allowedRoles={["Admin"]}>
           <AdminFeedback />
         </ProtectedRoute>
             }
           />

      </Routes>
    </BrowserRouter>
  );
}

export default App;