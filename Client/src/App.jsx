import { useState } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CommonRoutes from "./routes/CommonRoutes";
// import UserRoutes from "./routes/UserRoutes";
// import AdminRoutes from "./routes/AdminRoutes";
// import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Common Pages (Public) */}
        <Route path="/*" element={<CommonRoutes />} />

        {/* Protected User Routes
        <Route path="/user/*" element={<UserRoutes />} />

        {/* Protected Admin Routes */}
        {/* <Route path="/admin/*" element={<AdminRoutes />} /> */}

        {/* 404 Fallback */}
        {/* <Route path="*" element={<NotFound />} /> */} 
      </Routes>
    </BrowserRouter>
  );
}

export default App;
