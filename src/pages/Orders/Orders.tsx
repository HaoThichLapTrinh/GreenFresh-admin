import { useOrderStore } from "../../store/useOrderStore";

function Orders() {
  const { orders, updateStatus } = useOrderStore();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-green-700">Quản lý đơn hàng</h1>
      <table className="w-full bg-white shadow rounded">
        <thead>
          <tr className="bg-green-600 text-white">
            <th className="p-2">ID</th>
            <th>Khách hàng</th>
            <th>Tổng tiền</th>
            <th>Ngày đặt</th>
            <th>Trạng thái</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id} className="border-b hover:bg-gray-50">
              <td className="p-2">{o.id}</td>
              <td>{o.customer}</td>
              <td>{o.total.toLocaleString()}đ</td>
              <td>{o.date}</td>
              <td>
                <select
                  value={o.status}
                  onChange={(e) => updateStatus(o.id, e.target.value as any)}
                  className="border p-1 rounded"
                >
                  <option>Đang vận chuyển</option>
                  <option>Đã giao</option>
                  <option>Đã hủy</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Orders; // ✅ thêm dòng này
