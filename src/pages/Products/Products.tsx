import { useState } from "react";
import { useProductStore } from "../../store/useProductStore";

type FormShape = {
  name: string;
  category: string;
  price: string;
  description: string;
  image: string;
};

export default function Products() {
  const { products, addProduct, updateProduct, deleteProduct } = useProductStore();
  const [form, setForm] = useState<FormShape>({ name: "", category: "", price: "", description: "", image: "" });
  const [editingId, setEditingId] = useState<number | null>(null);

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // tạo URL tạm để preview (lưu URL vào localStorage qua Zustand)
      const url = URL.createObjectURL(file);
      setForm((f) => ({ ...f, image: url }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.price) return alert("Điền đủ thông tin!");

    const payload = {
      name: form.name.trim(),
      category: form.category.trim(),
      price: Number(form.price),
      description: form.description.trim(),
      image: form.image || undefined,
    };

    if (editingId) {
      updateProduct(editingId, payload);
      setEditingId(null);
    } else {
      addProduct({ id: Date.now(), ...payload });
    }

    setForm({ name: "", category: "", price: "", description: "", image: "" });
  };

  const handleEditClick = (p: any) => {
    // map product -> form shape (ép kiểu price sang string)
    setForm({
      name: p.name ?? "",
      category: p.category ?? "",
      price: p.price != null ? String(p.price) : "",
      description: p.description ?? "",
      image: p.image ?? "",
    });
    setEditingId(p.id);
    // optionally scroll to top / focus input
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-green-700">Quản lý sản phẩm</h1>

      <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow mb-6">
        <div className="grid grid-cols-2 gap-4">
          <input
            placeholder="Tên sản phẩm"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="border p-2 rounded"
          />
          <input
            placeholder="Loại"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            className="border p-2 rounded"
          />
          <input
            placeholder="Giá"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            className="border p-2 rounded"
          />
          <input type="file" accept="image/*" onChange={handleImage} className="border p-2 rounded" />
        </div>

        <textarea
          placeholder="Mô tả"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="border p-2 rounded w-full mt-3"
        />

        <div className="flex items-center gap-3 mt-3">
          <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
            {editingId ? "Cập nhật" : "Thêm sản phẩm"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setForm({ name: "", category: "", price: "", description: "", image: "" });
                setEditingId(null);
              }}
              className="px-4 py-2 rounded border"
            >
              Hủy
            </button>
          )}
        </div>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((p: any) => (
          <div key={p.id} className="border rounded p-4 shadow bg-white flex flex-col">
            {p.image ? (
              // img có thể là URL.createObjectURL hoặc path string
              <img src={p.image} alt={p.name} className="h-40 w-full object-cover mb-2 rounded" />
            ) : (
              <div className="h-40 w-full bg-gray-100 mb-2 rounded flex items-center justify-center text-gray-400">
                Không có ảnh
              </div>
            )}

            <div className="flex-1">
              <h3 className="font-bold text-lg">{p.name}</h3>
              <p className="text-sm text-gray-600">{p.category}</p>
              <p className="text-green-600 font-semibold mt-2">{p.price != null ? Number(p.price).toLocaleString() : 0}₫</p>
              {p.description && <p className="text-sm text-gray-700 mt-2">{p.description}</p>}
            </div>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => handleEditClick(p)}
                className="px-3 py-1 bg-yellow-400 rounded hover:bg-yellow-500"
              >
                Sửa
              </button>
              <button onClick={() => deleteProduct(p.id)} className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600">
                Xóa
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
