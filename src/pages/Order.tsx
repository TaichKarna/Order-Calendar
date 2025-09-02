import { useState, useMemo } from 'react';
import { useOrdersStore } from '@/store/use-orders';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Card } from '@/components/ui/card';
import { CalendarHeader } from '@/components/calendar/CalendarHeader';
import { MonthGrid } from '@/components/calendar/MonthGrid';
import { WeekGrid } from '@/components/calendar/WeekGrid';
import { OrderPanel } from '@/components/calendar/OrderPanel';
import { CreateOrderDialog } from '@/components/order/CreateOrderDialog';
import OrderHeader from '@/components/order/Header';
import { FiltersBar } from '@/components/calendar/FilterBar';

function OrderPage() {
  const [view, setView] = useState<'monthly' | 'weekly'>('monthly');
  const [filters, setFilters] = useState<string[]>([]);
  const [openCreate, setOpenCreate] = useState(false);
  const [activeTab, setActiveTab] = useState('Orders');

  const tabs = ['Orders', 'Downtime Logs', 'Batch Releases'];

  const {
    monthCursor,
    setMonthCursor,
    weekCursor,
    setWeekCursor,
    hoveredOrderId,
    clearHover,
    selectedOrderId,
    setSelectedOrderId,
    initSeedIfEmpty,
  } = useOrdersStore();

  useMemo(() => {
    initSeedIfEmpty();
  }, [initSeedIfEmpty]);

  return (
    <TooltipProvider>
      <main className="min-h-screen mx-auto bg-[#F2F3F7] px-6 pb-10">
        <OrderHeader />

        <div className="border-b border-[#B5BFE2]">
          <div className="">
            <div className="flex space-x-5">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-2 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab
                      ? 'border-[#4050B1] text-black border-b-4'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        <FiltersBar
          filters={filters}
          onCreateOrder={() => setOpenCreate(true)}
          onFiltersChange={setFilters}
        />

        <div className="">
          <Card className="overflow-hidden rounded-none shadown-lg border-gray-100">
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-[1fr_320px]">
                <div className="flex flex-col gap-4 border-r-1">
                  <CalendarHeader
                    view={view}
                    onViewChange={setView}
                    filters={filters}
                    onFiltersChange={setFilters}
                    monthCursor={monthCursor}
                    setMonthCursor={setMonthCursor}
                    weekCursor={weekCursor}
                    setWeekCursor={setWeekCursor}
                    onCreate={() => setOpenCreate(true)}
                  />

                  <div
                    className={` border ${
                      hoveredOrderId ? 'transition-opacity' : ''
                    }`}
                    onMouseLeave={clearHover}
                  >
                    {view === 'monthly' ? (
                      <MonthGrid filters={filters} />
                    ) : (
                      <WeekGrid filters={filters} />
                    )}
                  </div>
                </div>

                <aside className="">
                  <OrderPanel
                    filters={filters}
                    onSelect={(id) => setSelectedOrderId(id)}
                    selectedId={selectedOrderId}
                  />
                </aside>
              </div>
            </div>
          </Card>
        </div>

        <CreateOrderDialog open={openCreate} onOpenChange={setOpenCreate} />
      </main>
    </TooltipProvider>
  );
}

export default OrderPage;
