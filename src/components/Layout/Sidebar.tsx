import { Link, useLocation } from "react-router-dom";

const links = [
  { path: "/", label: "Dashboard" },
  { path: "/products", label: "Sản phẩm" },
  { path: "/users", label: "Người dùng" },
  { path: "/orders", label: "Đơn hàng" },
  { path: "/news", label: "Tin tức" },
  { path: "/contacts", label: "Liên hệ" },
];

export default function Sidebar() {
  const location = useLocation();
  return (
    <aside className="w-60 bg-green-700 text-white flex flex-col">
      <div className="text-2xl font-bold text-center py-5 border-b border-green-500">
        🌿 GreenFresh
      </div>
      <nav className="flex-1">
        {links.map((l) => (
          <Link
            key={l.path}
            to={l.path}
            className={`block px-5 py-3 hover:bg-green-600 ${
              location.pathname === l.path ? "bg-green-600" : ""
            }`}
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
