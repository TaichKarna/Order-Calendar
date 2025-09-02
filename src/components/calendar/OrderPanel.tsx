import { useOrdersStore } from '@/store/use-orders';
import { getDurationDays } from '@/lib/date';
import { OrderStatus } from '@/types/order';
import { STATUS_COLORS } from '@/constants/status-colors';
import { Info } from 'lucide-react';

export function ProgressCircle({
  value,
  color,
}: {
  value: number;
  color?: string;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  const radius = 10;
  const circumference = 2 * Math.PI * radius;
  const dash = (clamped / 100) * circumference;

  return (
    <svg width="24" height="24" viewBox="0 0 28 28" className="shrink-0">
      <circle
        cx="14"
        cy="14"
        r={radius}
        fill="none"
        stroke="#e5e7eb"
        strokeWidth="2.5"
      />
      <circle
        cx="14"
        cy="14"
        r={radius}
        fill="none"
        stroke={color || '#65BB6E'}
        strokeWidth="2.5"
        strokeDasharray={`${dash} ${circumference - dash}`}
        strokeLinecap="round"
        transform="rotate(-90 14 14)"
      />
    </svg>
  );
}

function getStatusStyles(status: OrderStatus) {
  switch (status) {
    case OrderStatus.Completed:
      return { backgroundColor: STATUS_COLORS[status], color: 'white' };
    case OrderStatus.InProgress:
      return { backgroundColor: STATUS_COLORS[status], color: 'white' };
    case OrderStatus.Cancelled:
      return { backgroundColor: STATUS_COLORS[status], color: 'white' };
    case OrderStatus.Planned:
      return {
        color: STATUS_COLORS[status],
        border: '1px solid',
        borderColor: STATUS_COLORS[status],
      };
    case OrderStatus.Pending:
      return {
        color: 'black',
        border: '1px solid',
        borderColor: STATUS_COLORS[status],
      };
  }
}

export function OrderPanel({
  filters,
  onSelect,
  selectedId,
}: {
  filters: string[];
  onSelect: (id: string) => void;
  selectedId: string | null;
}) {
  const { orders, setSelectedOrderId } = useOrdersStore();

  const visible = orders.filter(
    (o) => filters.length === 0 || filters.includes(o.status)
  );

  return (
    <div className="w-full overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-xs bg-white">
          <thead className="bg-white border-b border-gray-200">
            <tr>
              <th
                scope="col"
                className="py-2 px-1 text-center font-medium text-black text-xs"
              ></th>
              <th
                scope="col"
                className="py-2 px-1 text-left font-medium text-black text-xs"
              >
                <div className="flex items-center gap-1">
                  <span className="truncate">Plan/Order</span>
                  <Info className="w-3 h-3 text-gray-400 shrink-0" />
                </div>
              </th>
              <th
                scope="col"
                className="py-2 px-1 text-center font-medium text-black text-xs"
              >
                Status
              </th>
              <th
                scope="col"
                className="py-2 px-1 text-center font-medium text-black text-xs"
              >
                Duration
              </th>
              <th
                scope="col"
                className="py-2 px-1 text-center font-medium text-black text-xs"
              >
                Progress
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {visible.map((o, idx) => {
              const statusColor = STATUS_COLORS[o.status];
              const statusStyles = getStatusStyles(o.status);

              const baseRowClass =
                'cursor-pointer hover:bg-gray-50 transition-colors';
              const selectedClass = selectedId === o.id ? 'bg-blue-50' : '';
              const rowClassName = [baseRowClass, selectedClass]
                .filter(Boolean)
                .join(' ');

              return (
                <tr
                  key={o.id}
                  onClick={() => {
                    setSelectedOrderId(o.id);
                    onSelect(o.id);
                  }}
                  className={rowClassName}
                >
                  <td className="py-2 px-1 text-center">
                    <span className="font-medium text-blue-600 text-xs">
                      #{idx + 1}
                    </span>
                  </td>
                  <td className="py-2 px-1">
                    <span className="font-mono font-medium text-gray-900 text-xs truncate block max-w-[80px]">
                      {o.id.substring(0, 8).toUpperCase()}
                    </span>
                  </td>
                  <td className="py-2 px-1 text-center">
                    <span
                      className="inline-flex items-center rounded px-1.5 py-0.5 text-xs font-medium uppercase tracking-wide"
                      style={statusStyles}
                    >
                      <span className="truncate max-w-[70px]">
                        {o.status.toUpperCase()}
                      </span>
                    </span>
                  </td>
                  <td className="py-2 px-1 text-center">
                    <span className="text-gray-700 text-xs">
                      {getDurationDays(o.startDate, o.endDate)}d
                    </span>
                  </td>
                  <td className="py-2 px-1">
                    <div className="flex items-center justify-center gap-1">
                      <span className="text-gray-700 text-xs font-medium min-w-[16px]">
                        {o.progress}
                      </span>
                      <ProgressCircle value={o.progress} color={statusColor} />
                    </div>
                  </td>
                </tr>
              );
            })}
            {visible.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="py-6 text-center text-gray-500 text-xs"
                >
                  No orders match the current filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
