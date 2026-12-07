
import {
  Package,
  Boxes,
  ClipboardList,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";

const stats = [
  {
    title: "Total Items",
    description: "Registered inventory items",
    icon: Package,
  },
  {
    title: "Available Stock",
    description: "Current available quantity",
    icon: Boxes,
  },
  {
    title: "Pending Requisitions",
    description: "Awaiting approval or action",
    icon: ClipboardList,
  },
  {
    title: "Low Stock Alerts",
    description: "Items requiring replenishment",
    icon: AlertTriangle,
  },
];

function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">
          Dashboard
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Overview of your store operations
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="bg-white border border-slate-200 rounded-xl p-5"
            >
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Icon size={22} />
                </div>

                <span className="text-xs text-slate-400">
                  API pending
                </span>
              </div>

              <h3 className="text-sm font-medium text-slate-600 mt-5">
                {stat.title}
              </h3>

              <p className="text-2xl font-bold text-slate-400 mt-1">
                —
              </p>

              <p className="text-xs text-slate-500 mt-2">
                {stat.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <section className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-slate-800">
              Recent Requisitions
            </h2>
            <ArrowRight size={18} className="text-slate-400" />
          </div>

          <div className="py-12 text-center">
            <ClipboardList
              size={35}
              className="mx-auto text-slate-300"
            />
            <p className="text-sm font-medium text-slate-600 mt-3">
              No data connected yet
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Requisition activity will appear here.
            </p>
          </div>
        </section>

        <section className="bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-slate-800">
              Low Stock Alerts
            </h2>
            <ArrowRight size={18} className="text-slate-400" />
          </div>

          <div className="py-12 text-center">
            <AlertTriangle
              size={35}
              className="mx-auto text-slate-300"
            />
            <p className="text-sm font-medium text-slate-600 mt-3">
              No data connected yet
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Stock alerts will appear here.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

export default DashboardPage;
