import { Link, Outlet, useLocation } from "react-router-dom";

export default function AdminLayout() {
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-green-700 text-white p-5">
        <h1 className="text-2xl font-bold mb-6">🌿 GreenFresh Admin</h1>
        <nav className="space-y-3">
          <NavItem to="/" active={pathname === "/"} label="Dashboard" />
          <NavItem to="/users" active={pathname === "/users"} label="Người dùng" />
          <NavItem to="/products" active={pathname === "/products"} label="Sản phẩm" />
          <NavItem to="/news" active={pathname === "/news"} label="Bài viết" />
          <NavItem to="/contacts" active={pathname === "/contacts"} label="Liên hệ" />
          <NavItem to="/orders" active={pathname === "/orders"} label="Đơn hàng" />
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}

function NavItem({
  to,
  active,
  label,
}: {
  to: string;
  active: boolean;
  label: string;
}) {
  return (
    <Link
      to={to}
      className={`block px-3 py-2 rounded-md transition ${
        active ? "bg-green-500 text-white" : "hover:bg-green-600"
      }`}
    >
      {label}
    </Link>
  );
}
