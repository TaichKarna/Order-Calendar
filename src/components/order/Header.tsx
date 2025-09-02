import { Search, Command, ChevronDown } from 'lucide-react';

function OrderHeader() {
  return (
    <div className="pt-3 pb-6 flex items-center justify-between">
      <h1 className="text-2xl font-medium text-[#3B3D4A]">Production</h1>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-300 w-4 h-4" />
        <ChevronDown className="absolute left-7 top-1/2 -translate-y-1/2 text-gray-300 w-4 h-4" />
        <input
          type="text"
          placeholder="Search"
          className="pl-12 pr-8 py-1.5 text-sm border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 w-64 placeholder:text-gray-400"
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex bg-gray-100  px-1 py-1 rounded items-center gap-1">
          <Command className="w-3 h-3 text-gray-600" />
          <span className="text-xs text-gray-600">K</span>
        </div>
      </div>
    </div>
  );
}

export default OrderHeader;
