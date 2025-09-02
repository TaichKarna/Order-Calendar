import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Filter, Plus, ChevronDown } from 'lucide-react';
import { OrderStatus } from '@/types/order';

type FiltersPopoverProps = {
  filters: string[];
  onFiltersChange: (filters: string[]) => void;
  onCreateOrder: () => void;
};

export function FiltersBar({
  filters,
  onFiltersChange,
  onCreateOrder,
}: FiltersPopoverProps) {
  return (
    <div className="flex items-center justify-between gap-3 py-8">
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className="gap-2 bg-transparent px-3 rounded-sm font-medium border-gray-400 text-black hover:bg-gray-50"
          >
            <Filter className="w-4 h-4" />
            Filters
            <ChevronDown className="w-4 h-4" />
          </Button>
        </PopoverTrigger>

        <PopoverContent align="start" className="w-56 p-3">
          <div className="flex flex-col gap-3">
            {Object.values(OrderStatus).map((status) => {
              const checked = filters.includes(status);
              return (
                <label key={status} className="flex items-center gap-2 text-sm">
                  <Checkbox
                    checked={checked}
                    onCheckedChange={(val) => {
                      const set = new Set(filters);
                      if (val) set.add(status);
                      else set.delete(status);
                      onFiltersChange([...set]);
                    }}
                  />
                  {status}
                </label>
              );
            })}
            {filters.length > 0 && (
              <Button
                size="sm"
                variant="ghost"
                className="self-end"
                onClick={() => onFiltersChange([])}
              >
                Clear all
              </Button>
            )}
          </div>
        </PopoverContent>
      </Popover>

      <Button
        className="gap-2 bg-[#4150B6] px-3 rounded-md shadow-md hover:bg-blue-700 text-white"
        onClick={onCreateOrder}
      >
        Create Order
        <Plus className="w-4 h-4" />
      </Button>
    </div>
  );
}
