import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useOrdersStore, AREAS, ASSIGNEES } from '@/store/use-orders';
import { OrderStatus } from '@/types/order';
import { formatISO } from 'date-fns';
import { toast } from 'sonner';
import { CalendarDays, MapPin, User, CheckCircle } from 'lucide-react';
import { STATUS_COLORS } from '@/constants/status-colors';

// ✅ Reusable color helpers
function getStatusStyles(status: OrderStatus) {
  switch (status) {
    case OrderStatus.Completed:
    case OrderStatus.InProgress:
    case OrderStatus.Cancelled:
      return {
        backgroundColor: `${STATUS_COLORS[status]}20`, // light background
        color: STATUS_COLORS[status],
      };

    case OrderStatus.Planned:
    case OrderStatus.Pending:
      return {
        backgroundColor: `${STATUS_COLORS[status]}20`,
        color: STATUS_COLORS[status],
      };

    default:
      return {
        backgroundColor: '#f3f4f6',
        color: '#374151',
      };
  }
}

function getStatusDotStyle(status: OrderStatus) {
  return {
    backgroundColor: STATUS_COLORS[status] || '#9ca3af',
  };
}

export function CreateOrderDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
}) {
  const { addOrder } = useOrdersStore();

  const [status, setStatus] = useState<OrderStatus>(OrderStatus.Planned);
  const [area, setArea] = useState<string>(AREAS[0]);
  const [assignee, setAssignee] = useState<string>(ASSIGNEES[0]);
  const [start, setStart] = useState(
    formatISO(new Date(), { representation: 'date' })
  );
  const [end, setEnd] = useState(
    formatISO(new Date(), { representation: 'date' })
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const resetForm = () => {
    setStatus(OrderStatus.Planned);
    setArea(AREAS[0]);
    setAssignee(ASSIGNEES[0]);
    setStart(formatISO(new Date(), { representation: 'date' }));
    setEnd(formatISO(new Date(), { representation: 'date' }));
    setIsSubmitting(false);
  };

  useEffect(() => {
    if (open) resetForm();
  }, [open]);

  const handleSubmit = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      const result = addOrder({
        status,
        area,
        assignee,
        startDate: start,
        endDate: end,
      });

      if (result.success) {
        toast.success('Order created successfully', {
          description: `New order assigned to ${assignee} in ${area}`,
          icon: <CheckCircle className="w-4 h-4" />,
          duration: 2000,
        });
        onOpenChange(false);
      } else {
        toast.error('Failed to create order', {
          description: result.message || 'An error occurred',
        });
      }
    } catch (error) {
      console.error(error);
      toast.error('Failed to create order', {
        description: 'Unexpected error. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (isSubmitting) return;
    resetForm();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent
        className="sm:max-w-[480px]"
        onPointerDownOutside={(e) => {
          if (isSubmitting) e.preventDefault();
        }}
      >
        <DialogHeader className="space-y-3">
          <DialogTitle className="text-xl font-semibold flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
              <CalendarDays className="w-4 h-4 text-blue-600" />
            </div>
            Create New Order
          </DialogTitle>
          <DialogDescription className="text-sm text-gray-600">
            Fill in the details below to create a new production order.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Status */}
          <div className="space-y-3">
            <Label className="text-sm font-medium flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full"
                style={getStatusDotStyle(status)}
              />
              Status
            </Label>
            <Select
              value={status}
              onValueChange={(v) => setStatus(v as OrderStatus)}
              disabled={isSubmitting}
            >
              <SelectTrigger className="h-11">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                {Object.values(OrderStatus).map((s) => (
                  <SelectItem key={s} value={s}>
                    <div className="flex items-center gap-2">
                      <div
                        className="w-2 h-2 rounded-full"
                        style={getStatusDotStyle(s)}
                      />
                      {s}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Area & Assignee */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <Label className="text-sm font-medium flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-gray-500" />
                Area
              </Label>
              <Select
                value={area}
                onValueChange={setArea}
                disabled={isSubmitting}
              >
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Select area" />
                </SelectTrigger>
                <SelectContent>
                  {AREAS.map((a) => (
                    <SelectItem key={a} value={a}>
                      {a}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-medium flex items-center gap-2">
                <User className="w-3.5 h-3.5 text-gray-500" />
                Assignee
              </Label>
              <Select
                value={assignee}
                onValueChange={setAssignee}
                disabled={isSubmitting}
              >
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Assign user" />
                </SelectTrigger>
                <SelectContent>
                  {ASSIGNEES.map((a) => (
                    <SelectItem key={a} value={a}>
                      {a}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Dates */}
          <div className="space-y-3">
            <Label className="text-sm font-medium flex items-center gap-2">
              <CalendarDays className="w-3.5 h-3.5 text-gray-500" />
              Schedule
            </Label>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label
                  htmlFor="start-date"
                  className="text-xs text-gray-500 uppercase tracking-wider"
                >
                  Start Date
                </Label>
                <Input
                  id="start-date"
                  type="date"
                  value={start}
                  onChange={(e) => setStart(e.target.value)}
                  className="h-11"
                  disabled={isSubmitting}
                />
              </div>
              <div className="space-y-2">
                <Label
                  htmlFor="end-date"
                  className="text-xs text-gray-500 uppercase tracking-wider"
                >
                  End Date
                </Label>
                <Input
                  id="end-date"
                  type="date"
                  value={end}
                  onChange={(e) => setEnd(e.target.value)}
                  className="h-11"
                  disabled={isSubmitting}
                />
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-100">
            <h4 className="text-sm font-medium text-gray-900 mb-2">
              Order Summary
            </h4>
            <div className="space-y-1 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Status:</span>
                <span
                  className="px-2 py-0.5 rounded-full text-xs font-medium"
                  style={getStatusStyles(status)}
                >
                  {status}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Area:</span>
                <span className="font-medium">{area}</span>
              </div>
              <div className="flex justify-between">
                <span>Assignee:</span>
                <span className="font-medium">{assignee}</span>
              </div>
              <div className="flex justify-between">
                <span>Duration:</span>
                <span className="font-medium">
                  {start} to {end}
                </span>
              </div>
            </div>
          </div>
        </div>

        <DialogFooter className="gap-3">
          <Button
            variant="outline"
            onClick={handleClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="min-w-[100px]"
          >
            {isSubmitting ? 'Creating...' : 'Create Order'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
