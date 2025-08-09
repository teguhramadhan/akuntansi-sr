import {
  BanknotesIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
} from "@heroicons/react/24/outline";

export default function Dashboard() {
  const summary = [
    {
      title: "Total Asset",
      value: "Rp 1.200.000.000",
      icon: BanknotesIcon,
      borderColor: "border-blue-500",
      iconColor: "text-blue-500",
    },
    {
      title: "Total Income",
      value: "Rp 250.000.000",
      icon: ArrowTrendingUpIcon,
      borderColor: "border-green-500",
      iconColor: "text-green-500",
    },
    {
      title: "Total Expense",
      value: "Rp 150.000.000",
      icon: ArrowTrendingDownIcon,
      borderColor: "border-red-500",
      iconColor: "text-red-500",
    },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Welcome to the Dashboard</h1>

      {/* Summary Cards */}
      <div className="flex gap-6 flex-wrap">
        {summary.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className={`flex-1 min-w-[250px] px-6 py-8 rounded-md shadow-md border-l-8 ${item.borderColor} bg-white`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-8 h-8 ${item.iconColor}`} />
                <h2 className="text-lg font-semibold text-gray-700">
                  {item.title}
                </h2>
              </div>
              <p className="text-2xl font-bold mt-4 text-gray-900">
                {item.value}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
