// import React, { use, useState } from "react";
// import { Route, Routes } from "react-router-dom";
// import AddFood from "./pages/AddFood/AddFood";
// import ListFood from "./pages/ListFood/ListFood";
// import Orders from "./pages/Orders/Orders";
// import Sidebar from "./components/Sidebar/Sidebar";
// import Menubar from "./components/Menubar/Menubar";
// import { ToastContainer } from "react-toastify";
// import DashboardLayout from "./components/Layout/DashboardLayout";
// import "react-toastify/dist/ReactToastify.css";

// const App = () => {
//   const [sidebarVisible, setSidebarVisible] = useState(true);

//   const toggleSidebar = () => {
//     setSidebarVisible(!sidebarVisible);
//   };
//   return (
//     <div
//       className="d-flex"
//       id="wrapper">
//       <Sidebar sidebarVisible={sidebarVisible} />

//       <div id="page-content-wrapper">
//         <Menubar toggleSidebar={toggleSidebar} />
//         <ToastContainer />

//         <div className="container-fluid">
//           <Routes>
//             <Route
//               path="/add"
//               element={<AddFood />}
//             />
//             <Route
//               path="/list"
//               element={<ListFood />}
//             />
//             <Route
//               path="/orders"
//               element={<Orders />}
//             />
//             <Route
//               path="/"
//               element={<ListFood />}
//             />
//           </Routes>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default App;

import React from "react";
import { Route, Routes } from "react-router-dom";
import AddFood from "./pages/AddFood/AddFood";
import ListFood from "./pages/ListFood/ListFood";
import Orders from "./pages/Orders/Orders";
import DashboardLayout from "./components/Layout/DashboardLayout"; // ✅ new layout
import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

const App = () => {
  return (
    <>
      <ToastContainer />

      <Routes>
        <Route
          path="/"
          element={
            <DashboardLayout>
              <ListFood />
            </DashboardLayout>
          }
        />
        <Route
          path="/add"
          element={
            <DashboardLayout>
              <AddFood />
            </DashboardLayout>
          }
        />
        <Route
          path="/list"
          element={
            <DashboardLayout>
              <ListFood />
            </DashboardLayout>
          }
        />
        <Route
          path="/orders"
          element={
            <DashboardLayout>
              <Orders />
            </DashboardLayout>
          }
        />
      </Routes>
    </>
  );
};

export default App;
