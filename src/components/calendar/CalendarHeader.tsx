import { format } from 'date-fns';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';

type Props = {
  view: 'monthly' | 'weekly';
  onViewChange: (v: 'monthly' | 'weekly') => void;
  filters: string[];
  onFiltersChange: (s: string[]) => void;
  monthCursor: Date;
  setMonthCursor: (d: Date) => void;
  weekCursor: Date;
  setWeekCursor: (d: Date) => void;
  onCreate: () => void;
};

export function CalendarHeader(props: Props) {
  const {
    view,
    onViewChange,
    monthCursor,
    setMonthCursor,
    weekCursor,
    setWeekCursor,
  } = props;

  function prev() {
    if (view === 'monthly') {
      const d = new Date(monthCursor);
      d.setMonth(d.getMonth() - 1);
      setMonthCursor(d);
    } else {
      const d = new Date(weekCursor);
      d.setDate(d.getDate() - 7);
      setWeekCursor(d);
    }
  }
  function next() {
    if (view === 'monthly') {
      const d = new Date(monthCursor);
      d.setMonth(d.getMonth() + 1);
      setMonthCursor(d);
    } else {
      const d = new Date(weekCursor);
      d.setDate(d.getDate() + 7);
      setWeekCursor(d);
    }
  }
  function jumpToday() {
    const today = new Date();
    setMonthCursor(new Date(today.getFullYear(), today.getMonth(), 1));
    setWeekCursor(today);
  }

  const label =
    view === 'monthly'
      ? format(monthCursor, 'LLLL yyyy')
      : `${format(weekCursor, 'LLLL d, yyyy')} (Week)`;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-4">
      <div className="flex items-center gap-2">
        <div className="text-xl font-semibold">{label}</div>
        <div>
          <Button
            variant="ghost"
            size="icon"
            onClick={prev}
            aria-label="Previous"
          >
            <ChevronLeft className="size-5" />
          </Button>
          <Button variant="ghost" size="icon" onClick={next} aria-label="Next">
            <ChevronRight className="size-5" />
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={jumpToday}
          className="ml-1 bg-transparent rounded-sm"
        >
          This Month
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="gap-1 bg-transparent rounded-sm"
            >
              Monthly / Weekly <ChevronDown className="ml-1 size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onViewChange('monthly')}>
              Monthly
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onViewChange('weekly')}>
              Weekly
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
