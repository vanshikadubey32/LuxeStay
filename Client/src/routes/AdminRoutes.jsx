// import { Routes, Route, Navigate } from "react-router-dom";
// import { useAuth } from "../context/authContext";
// import ProtectedRoute from "./ProtectedRoute";

// import Dashboard from "../pages/admin/Dashboard";
// import ManageHotels from "../pages/admin/ManageHotels";
// import ManageBookings from "../pages/admin/ManageBookings";
// import ManageUsers from "../pages/admin/ManageUsers";


// export default function AdminRoutes() {
//   const { user } = useAuth();

//   return (
//     <Routes>
//       <Route
//         path="/"
//         element={
//           <ProtectedRoute allowedRole="admin">
//             <Dashboard />
//           </ProtectedRoute>
//         }
//       />
//       <Route
//         path="/hotels"
//         element={
//           <ProtectedRoute allowedRole="admin">
//             <ManageHotels />
//           </ProtectedRoute>
//         }
//       />
//       <Route
//         path="/hotels/add"
//         element={
//           <ProtectedRoute allowedRole="admin">
//             <AddHotel />
//           </ProtectedRoute>
//         }
//       />
//       <Route
//         path="/bookings"
//         element={
//           <ProtectedRoute allowedRole="admin">
//             <ManageBookings />
//           </ProtectedRoute>
//         }
//       />
//       <Route
//         path="/users"
//         element={
//           <ProtectedRoute allowedRole="admin">
//             <ManageUsers />
//           </ProtectedRoute>
//         }
//       />
//       <Route
//         path="/reports"
//         element={
//           <ProtectedRoute allowedRole="admin">
//             <Reports />
//           </ProtectedRoute>
//         }
//       />
//       <Route path="*" element={<Navigate to="/" />} />
//     </Routes>
//   );
// }
