import { BookOpen, CheckCircle2, BookMarked, Clock } from "lucide-react";

interface Stats {
  total: number;
  available: number;
  borrowed: number;
  reserved: number;
}

export function StatsCards({ stats }: { stats: Stats }) {
  const statItems = [
    {
      label: "Total Books",
      value: stats.total,
      icon: BookOpen,
      color: "bg-indigo-50 text-indigo-600",
      border: "border-indigo-100",
    },
    {
      label: "Available",
      value: stats.available,
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-600",
      border: "border-emerald-100",
      change: "Siap dipinjam",
    },
    {
      label: "Borrowed",
      value: stats.borrowed,
      icon: BookMarked,
      color: "bg-rose-50 text-rose-600",
      border: "border-rose-100",
      change: "Sedang Dipinjam",
    },
    {
      label: "Reserved",
      value: stats.reserved,
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
      border: "border-amber-100",
      change: "Akan Dipinjam",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {statItems.map((stat) => (
        <div
          key={stat.label}
          className={`bg-white rounded-2xl p-5 border ${stat.border} shadow-sm hover:shadow-md transition-shadow`}
        >
          <div className="flex items-start justify-between mb-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
              <stat.icon className="w-5 h-5" />
            </div>
            <span className="text-2xl text-gray-900 font-bold">
              {stat.value}
            </span>
          </div>
          <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
          <p className="text-xs text-gray-400 mt-0.5">{stat.change}</p>
        </div>
      ))}
    </div>
  );
}