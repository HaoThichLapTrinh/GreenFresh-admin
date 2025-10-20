import { createBrowserRouter } from "react-router-dom";
import Layout from "../components/Layout/AdminLayout";
import Dashboard from "../pages/Dashboard/Dashboard";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Dashboard /> }, // ✅ route chính
    ],
  },
]);

export default router;
