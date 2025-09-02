import { OrderStatus } from '@/types/order';
import { toISODate } from '@/lib/date';
import type { Order } from '@/types/order';

function uuid8() {
  return crypto.randomUUID().slice(0, 8);
}

export const demoOrders: Order[] = (() => {
  const base = new Date();
  const y = base.getFullYear();
  const m = base.getMonth();

  return [
    {
      id: uuid8(),
      status: OrderStatus.Planned,
      startDate: toISODate(new Date(y, m, 1)),
      endDate: toISODate(new Date(y, m, 5)),
      area: 'Packaging',
      assignee: 'Ava Patel',
      progress: 0,
    },
    {
      id: uuid8(),
      status: OrderStatus.InProgress,
      startDate: toISODate(new Date(y, m, 3)),
      endDate: toISODate(new Date(y, m, 7)),
      area: 'Assembly',
      assignee: 'Noah Smith',
      progress: 40,
    },
    {
      id: uuid8(),
      status: OrderStatus.Completed,
      startDate: toISODate(new Date(y, m, 4)),
      endDate: toISODate(new Date(y, m, 9)),
      area: 'Quality Control',
      assignee: 'Maya Chen',
      progress: 100,
    },
    {
      id: uuid8(),
      status: OrderStatus.Cancelled,
      startDate: toISODate(new Date(y, m, 2)),
      endDate: toISODate(new Date(y, m, 10)),
      area: 'Logistics',
      assignee: 'Olivia Davis',
      progress: 0,
    },
    {
      id: uuid8(),
      status: OrderStatus.Pending,
      startDate: toISODate(new Date(y, m, 6)),
      endDate: toISODate(new Date(y, m, 12)),
      area: 'Maintenance',
      assignee: 'Ethan Lee',
      progress: 0,
    },
    {
      id: uuid8(),
      status: OrderStatus.Planned,
      startDate: toISODate(new Date(y, m, 8)),
      endDate: toISODate(new Date(y, m, 14)),
      area: 'Packaging',
      assignee: 'Noah Smith',
      progress: 0,
    },
    {
      id: uuid8(),
      status: OrderStatus.InProgress,
      startDate: toISODate(new Date(y, m, 10)),
      endDate: toISODate(new Date(y, m, 15)),
      area: 'Assembly',
      assignee: 'Liam Johnson',
      progress: 60,
    },
    {
      id: uuid8(),
      status: OrderStatus.Completed,
      startDate: toISODate(new Date(y, m, 12)),
      endDate: toISODate(new Date(y, m, 16)),
      area: 'Quality Control',
      assignee: 'Ava Patel',
      progress: 100,
    },
    {
      id: uuid8(),
      status: OrderStatus.Cancelled,
      startDate: toISODate(new Date(y, m, 11)),
      endDate: toISODate(new Date(y, m, 18)),
      area: 'Logistics',
      assignee: 'Ethan Lee',
      progress: 0,
    },
    {
      id: uuid8(),
      status: OrderStatus.Pending,
      startDate: toISODate(new Date(y, m, 14)),
      endDate: toISODate(new Date(y, m, 20)),
      area: 'Maintenance',
      assignee: 'Maya Chen',
      progress: 0,
    },
  ];
})();
