import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  isSameMonth,
  isSameDay,
  format,
  startOfDay,
  endOfDay,
} from 'date-fns';
import { useOrdersStore } from '@/store/use-orders';
import { OrderTag } from './OrderTag';
import { useMemo, useCallback } from 'react';

export function MonthGrid({ filters }: { filters: string[] }) {
  const { monthCursor, orders, dropOnDate } = useOrdersStore();

  const monthStart = startOfMonth(monthCursor);
  const monthEnd = endOfMonth(monthCursor);
  const gridStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const gridEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });

  // Compute grid days once per monthCursor
  const days = useMemo(() => {
    const result: Date[] = [];
    let day = gridStart;
    while (day <= gridEnd) {
      result.push(day);
      day = addDays(day, 1);
    }
    return result;
  }, [gridStart, gridEnd]);

  // Precompute orders per day
  const ordersByDay = useMemo(() => {
    const map = new Map<string, typeof orders>();
    days.forEach((d) => {
      const dayOrders = orders
        .filter((o) => {
          const start = startOfDay(new Date(o.startDate));
          const end = endOfDay(new Date(o.endDate));
          const isZeroDuration =
            start.getTime() === end.getTime() && isSameDay(start, d); // handle 0 duration
          const inRange = (start <= d && end >= d) || isZeroDuration;
          const passFilter = filters.length === 0 || filters.includes(o.status);
          return inRange && passFilter;
        })
        .sort((a, b) => a.status.localeCompare(b.status));
      map.set(d.toISOString(), dayOrders);
    });
    return map;
  }, [days, orders, filters]);

  const handleDrop = useCallback(
    (date: Date) => {
      dropOnDate(date);
    },
    [dropOnDate]
  );

  return (
    <div className="w-full border border-gray-200 overflow-hidden bg-white">
      {/* Week headers */}
      <div className="grid grid-cols-7 bg-[#F9FBFC]">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(
          (dayName, index) => (
            <div
              key={dayName}
              className={`px-3 py-2 text-center text-sm font-medium text-gray-700 border-r border-b border-gray-200 ${
                index === 6 ? 'border-r-0' : ''
              }`}
            >
              {dayName}
            </div>
          )
        )}
      </div>

      {/* Days */}
      <div className="grid grid-cols-7">
        {days.map((d, idx) => {
          const dayOrders = ordersByDay.get(d.toISOString()) ?? [];
          const isOtherMonth = !isSameMonth(d, monthStart);
          const isToday = isSameDay(d, new Date());
          const isLastColumn = idx % 7 === 6;
          const isLastRow = idx >= days.length - 7;

          const cellClasses = [
            'min-h-[120px]',
            'p-2',
            'border-r border-gray-200',
            'border-b border-gray-200',
            isLastColumn ? 'border-r-0' : '',
            isLastRow ? 'border-b-0' : '',
            isOtherMonth ? 'bg-[#F9FBFC]' : 'bg-white',
          ]
            .filter(Boolean)
            .join(' ');

          const dateClasses = [
            'text-sm mb-2',
            isToday
              ? 'font-bold text-blue-600 bg-blue-100 rounded-full w-6 h-6 flex items-center justify-center'
              : '',
            isOtherMonth && !isToday ? 'text-gray-400' : 'text-gray-900',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <div
              key={d.toISOString()}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => handleDrop(d)}
              className={cellClasses}
            >
              <div className="mb-1">
                <div className={dateClasses}>{format(d, 'd')}</div>
              </div>
              <div className="flex flex-col gap-2">
                {dayOrders.slice(0, 4).map((o) => (
                  <OrderTag key={o.id} order={o} compact />
                ))}
                {dayOrders.length > 4 && (
                  <div className="text-xs text-gray-500 text-center">
                    +{dayOrders.length - 4} more
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
