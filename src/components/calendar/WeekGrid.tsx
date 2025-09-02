import { startOfWeek, addDays, isSameDay, format } from 'date-fns';
import { useOrdersStore } from '@/store/use-orders';
import { OrderTag } from './OrderTag';
import { useMemo } from 'react';
import { cn } from '@/lib/utils';

export function WeekGrid({ filters }: { filters: string[] }) {
  const { weekCursor, orders, dropOnDate } = useOrdersStore();
  const weekStart = startOfWeek(weekCursor, { weekStartsOn: 0 });

  const days = useMemo(
    () => Array.from({ length: 7 }, (_, i) => addDays(weekStart, i)),
    [weekStart]
  );

  return (
    <div className="w-full">
      <div className="grid grid-cols-7 border-b text-xs text-muted-foreground">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
          <div key={d} className="px-2 py-2">
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {days.map((d, idx) => {
          const dayOrders = orders
            .filter((o) => {
              const inRange =
                new Date(o.startDate) <= d && new Date(o.endDate) >= d;
              const passFilter =
                filters.length === 0 || filters.includes(o.status);
              return inRange && passFilter;
            })
            .sort((a, b) => a.status.localeCompare(b.status));

          return (
            <div
              key={idx}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => dropOnDate(d)}
              className="min-h-[140px] border-b border-r p-2 last:border-r-0"
            >
              <div className="mb-2 flex items-center justify-between">
                <div
                  className={cn(
                    'text-xs',
                    isSameDay(d, new Date())
                      ? 'font-semibold text-foreground'
                      : 'text-muted-foreground'
                  )}
                >
                  {format(d, 'EEE d')}
                </div>
              </div>
              <div className="flex flex-col gap-2">
                {dayOrders.map((o) => (
                  <OrderTag key={o.id} order={o} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
