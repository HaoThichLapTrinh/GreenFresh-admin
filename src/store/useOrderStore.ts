import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Order = {
  id: number;
  customer: string;
  total: number;
  date: string;
  status: "Đang vận chuyển" | "Đã giao" | "Đã hủy";
};

type OrderStore = {
  orders: Order[];
  updateStatus: (id: number, status: Order["status"]) => void;
};

export const useOrderStore = create<OrderStore>()(
  persist(
    (set) => ({
      orders: [
        { id: 1, customer: "Nguyễn Văn A", total: 250000, date: "2025-10-15", status: "Đang vận chuyển" },
        { id: 2, customer: "Trần Thị B", total: 180000, date: "2025-10-18", status: "Đã giao" },
        { id: 3, customer: "Lê Văn C", total: 320000, date: "2025-10-19", status: "Đã hủy" },
      ],
      updateStatus: (id, status) =>
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === id ? { ...o, status } : o
          ),
        })),
    }),
    { name: "orders-storage" }
  )
);
