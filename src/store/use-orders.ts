import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Order } from '@/types/order';
import { OrderStatus } from '@/types/order';
import { addDays, differenceInCalendarDays } from 'date-fns';
import { toISODate } from '@/lib/date';
import { demoOrders } from '@/data/orders/demo-order';

export const STATUS_OPTIONS = Object.values(OrderStatus);

export const AREAS = [
  'Packaging',
  'Assembly',
  'Quality Control',
  'Maintenance',
  'Logistics',
];

export const ASSIGNEES = [
  'Ava Patel',
  'Noah Smith',
  'Maya Chen',
  'Liam Johnson',
  'Olivia Davis',
  'Ethan Lee',
];

type State = {
  orders: Order[];
  monthCursor: Date;
  weekCursor: Date;
  hoveredOrderId: string | null;
  selectedOrderId: string | null;
  draggingId: string | null;
};

type Actions = {
  setMonthCursor: (d: Date) => void;
  setWeekCursor: (d: Date) => void;
  setHoveredOrderId: (id: string | null) => void;
  clearHover: () => void;
  setSelectedOrderId: (id: string | null) => void;
  startDrag: (id: string) => void;
  dropOnDate: (date: Date) => void;
  addOrder: (payload: {
    status: OrderStatus;
    startDate: string;
    endDate: string;
    area: string;
    assignee: string;
  }) => { success: boolean; message?: string };
  initSeedIfEmpty: () => void;
};

function uuid8() {
  return crypto.randomUUID().slice(0, 8);
}

export const useOrdersStore = create<State & Actions>()(
  persist(
    (set, get) => ({
      orders: [],
      monthCursor: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
      weekCursor: new Date(),
      hoveredOrderId: null,
      selectedOrderId: null,
      draggingId: null,

      setMonthCursor: (d) => set({ monthCursor: d }),
      setWeekCursor: (d) => set({ weekCursor: d }),
      setHoveredOrderId: (id) => set({ hoveredOrderId: id }),
      clearHover: () => set({ hoveredOrderId: null }),
      setSelectedOrderId: (id) => set({ selectedOrderId: id }),

      startDrag: (id) => set({ draggingId: id }),

      dropOnDate: (date) => {
        const id = get().draggingId;
        if (!id) return;
        const orders = get().orders.slice();
        const idx = orders.findIndex((o) => o.id === id);
        if (idx === -1) return;
        const order = orders[idx];
        const duration = differenceInCalendarDays(
          new Date(order.endDate),
          new Date(order.startDate)
        );
        const newStart = toISODate(date);
        const newEnd = toISODate(addDays(date, duration));

        orders[idx] = { ...order, startDate: newStart, endDate: newEnd };
        set({ orders, draggingId: null });
      },

      addOrder: ({ status, startDate, endDate, area, assignee }) => {
        const newStart = new Date(startDate);
        const newEnd = new Date(endDate);

        if (newEnd < newStart) {
          return {
            success: false,
            message: 'End date cannot be before start date',
          };
        }

        const hasConflict = get().orders.some((o) => {
          if (o.area !== area) return false;

          const existingStart = new Date(o.startDate).getTime();
          const existingEnd = new Date(o.endDate).getTime();
          const newStart = new Date(startDate).getTime();
          const newEnd = new Date(endDate).getTime();

          return existingStart === newStart && existingEnd === newEnd;
        });

        if (hasConflict) {
          return {
            success: false,
            message: `This schedule overlaps with an existing order in ${area}`,
          };
        }

        const id = uuid8();
        const progress = status === OrderStatus.Completed ? 100 : 0;

        const newOrder: Order = {
          id,
          status,
          startDate,
          endDate,
          area,
          assignee,
          progress,
        };

        set({ orders: [...get().orders, newOrder] });
        return { success: true };
      },

      initSeedIfEmpty: () => {
        const { orders } = get();
        if (orders.length > 0) return;

        set({ orders: demoOrders });
      },
    }),
    {
      name: 'production-calendar-v1',
      partialize: (s) => ({
        orders: s.orders,
        monthCursor: s.monthCursor,
        weekCursor: s.weekCursor,
      }),
    }
  )
);
