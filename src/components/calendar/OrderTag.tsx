import * as React from 'react';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { useOrdersStore } from '@/store/use-orders';
import { getDurationDays } from '@/lib/date';
import { STATUS_COLORS } from '@/constants/status-colors';
import type { Order } from '@/types/order';
import { OrderStatus } from '@/types/order';

type OrderTagProps = {
  order: Order;
  compact?: boolean;
};

function OrderTagBase({ order, compact = false }: OrderTagProps) {
  const startDrag = useOrdersStore((s) => s.startDrag);
  const setSelectedOrderId = useOrdersStore((s) => s.setSelectedOrderId);

  const isSelected = useOrdersStore(
    React.useCallback((s) => s.selectedOrderId === order.id, [order.id])
  );

  const styles = React.useMemo(() => {
    switch (order.status) {
      case OrderStatus.Completed:
      case OrderStatus.InProgress:
      case OrderStatus.Cancelled:
        return {
          backgroundColor: STATUS_COLORS[order.status],
          color: 'white',
        };
      case OrderStatus.Planned:
        return {
          color: STATUS_COLORS[order.status],
          border: `1px solid ${STATUS_COLORS[order.status]}`,
          backgroundColor: 'white',
        };
      case OrderStatus.Pending:
        return {
          color: STATUS_COLORS[order.status],
          border: `1px solid ${STATUS_COLORS[order.status]}`,
          backgroundColor: 'white',
        };
      default:
        return {};
    }
  }, [order.status]);

  const className = React.useMemo(
    () =>
      [
        'flex items-center justify-between gap-1 rounded px-2 text-xs font-medium',
        compact ? ' py-1' : ' py-2',
        'transition-opacity',
        'group-hover:opacity-30 hover:!opacity-100',
        isSelected ? 'ring-2 ring-blue-500 ring-offset-1 !opacity-100' : '',
        'cursor-grab',
      ]
        .filter(Boolean)
        .join(' '),
    [compact, isSelected]
  );

  const content = (
    <div
      draggable
      role="button"
      aria-label={`Order ${order.id}`}
      onDragStart={() => startDrag(order.id)}
      onClick={(e) => {
        e.stopPropagation();
        setSelectedOrderId(order.id);
      }}
      onMouseDown={(e) => e.preventDefault()}
      className={className}
      style={styles}
      data-selected={isSelected ? 'true' : 'false'}
    >
      <span className="bg-white px-1 font-medium text-[#4150B6]">
        #{order.id.substring(0, 2).toUpperCase()}
      </span>
      <span className="truncate font-medium">
        {order.id.substring(0, 8).toUpperCase()}
      </span>
    </div>
  );

  return (
    <Tooltip>
      <TooltipTrigger asChild>{content}</TooltipTrigger>
      <TooltipContent side="top" className="text-xs">
        <div className="space-y-1">
          <div className="font-medium">
            Order #{order.id.substring(0, 8).toUpperCase()}
          </div>
          <div>Status: {order.status}</div>
          <div>
            Duration: {getDurationDays(order.startDate, order.endDate)} days
          </div>
          <div>Area: {order.area}</div>
          <div>Assignee: {order.assignee}</div>
        </div>
      </TooltipContent>
    </Tooltip>
  );
}

export const OrderTag = React.memo(
  OrderTagBase,
  (prev, next) =>
    prev.compact === next.compact &&
    prev.order.id === next.order.id &&
    prev.order.status === next.order.status &&
    prev.order.startDate === next.order.startDate &&
    prev.order.endDate === next.order.endDate &&
    prev.order.area === next.order.area &&
    prev.order.assignee === next.order.assignee
);
