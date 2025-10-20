import { Routes, Route } from "react-router-dom";
import AdminLayout from "./components/Layout/AdminLayout";
import Dashboard from "./pages/Dashboard/Dashboard";
import Products from "./pages/Products/Products";
import Users from "./pages/Users/Users";
import Orders from "./pages/Orders/Orders";
import News from "./pages/News/News";
import Contacts from "./pages/Contacts/Contacts";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<AdminLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="products" element={<Products />} />
        <Route path="users" element={<Users />} />
        <Route path="orders" element={<Orders />} />
        <Route path="news" element={<News />} />
        <Route path="contacts" element={<Contacts />} />
      </Route>
    </Routes>
  );
}
