import { OrderStatus } from '@/types/order';

export const STATUS_COLORS: Record<OrderStatus, string> = {
  [OrderStatus.Completed]: '#65BB6E', // green
  [OrderStatus.InProgress]: '#25A99E', // blue
  [OrderStatus.Cancelled]: '#F84136', // red
  [OrderStatus.Planned]: '#8441A9', // amber
  [OrderStatus.Pending]: '#E2C56D', // yellow
};
