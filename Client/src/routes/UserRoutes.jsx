// import { Routes, Route, Navigate } from "react-router-dom";
// import { useAuth } from "../context/authContext";
// import ProtectedRoute from "./ProtectedRoute";

// import Home from "../pages/user/Home";
// import Bookings from "../pages/user/Bookings";
// import Profile from "../pages/user/Profile";
// import Checkout from "../pages/user/Checkout";

// export default function UserRoutes() {
//   const { user } = useAuth();

//   return (
//     <Routes>
//       <Route
//         path="/"
//         element={
//           <ProtectedRoute allowedRole="user">
//             <Home />
//           </ProtectedRoute>
//         }
//       />
//       <Route
//         path="/bookings"
//         element={
//           <ProtectedRoute allowedRole="user">
//             <Bookings />
//           </ProtectedRoute>
//         }
//       />
//       <Route
//         path="/profile"
//         element={
//           <ProtectedRoute allowedRole="user">
//             <Profile />
//           </ProtectedRoute>
//         }
//       />
//       <Route
//         path="/book/:id"
//         element={
//           <ProtectedRoute allowedRole="user">
//             <Checkout />
//           </ProtectedRoute>
//         }
//       />
//       <Route path="*" element={<Navigate to="/" />} />
//     </Routes>
//   );
// }
