export enum OrderStatus {
  Completed = 'Completed',
  InProgress = 'In Progress',
  Cancelled = 'Cancelled',
  Planned = 'Planned',
  Pending = 'Pending'
}

export type Order = {
  id: string;
  status: OrderStatus;
  startDate: string;
  endDate: string;
  area: string;
  assignee: string;
  progress: number;
};
