import { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import { ArrowUpRight, ArrowDownRight, Users, Activity, DollarSign, ShoppingCart } from "lucide-react";
import DashboardLayout from "@/components/layout/DashboardLayout";

const MONTHLY_DATA = [
  { month: "Jan", revenue: 4200, users: 120 },
  { month: "Feb", revenue: 5100, users: 145 },
  { month: "Mar", revenue: 4800, users: 160 },
  { month: "Apr", revenue: 6300, users: 190 },
  { month: "May", revenue: 5900, users: 210 },
  { month: "Jun", revenue: 7200, users: 250 },
  { month: "Jul", revenue: 8100, users: 280 },
];

const STATS = [
  { label: "Total Users", value: "2,847", change: "+12.5%", up: true, icon: Users },
  { label: "Revenue", value: "$48,200", change: "+8.2%", up: true, icon: DollarSign },
  { label: "Active Sessions", value: "1,234", change: "-3.1%", up: false, icon: Activity },
  { label: "Conversions", value: "642", change: "+18.7%", up: true, icon: ShoppingCart },
];

const AnalyticsDashboard = () => {
  const chartColor = useMemo(() => "hsl(142, 71%, 45%)", []);

  return (
    <DashboardLayout>
      <div className="animate-fade-in space-y-6">
        <div>
          <h1>Analytics</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Overview of your application performance
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {STATS.map(({ label, value, change, up, icon: Icon }) => (
            <div
              key={label}
              className="rounded-lg border border-border bg-card p-5"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">{label}</span>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </div>
              <p className="mt-2 text-2xl font-bold">{value}</p>
              <div className="mt-1 flex items-center gap-1 text-xs">
                {up ? (
                  <ArrowUpRight className="h-3 w-3 text-primary" />
                ) : (
                  <ArrowDownRight className="h-3 w-3 text-destructive" />
                )}
                <span className={up ? "text-primary" : "text-destructive"}>
                  {change}
                </span>
                <span className="text-muted-foreground">vs last month</span>
              </div>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-lg border border-border bg-card p-5">
            <h3 className="mb-4">Revenue</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={MONTHLY_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(140,10%,90%)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(150,5%,45%)" />
                  <YAxis tick={{ fontSize: 12 }} stroke="hsl(150,5%,45%)" />
                  <Tooltip
                    contentStyle={{
                      border: "1px solid hsl(140,10%,90%)",
                      borderRadius: "6px",
                      fontSize: "13px",
                    }}
                  />
                  <Bar dataKey="revenue" fill={chartColor} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-5">
            <h3 className="mb-4">User Growth</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MONTHLY_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(140,10%,90%)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(150,5%,45%)" />
                  <YAxis tick={{ fontSize: 12 }} stroke="hsl(150,5%,45%)" />
                  <Tooltip
                    contentStyle={{
                      border: "1px solid hsl(140,10%,90%)",
                      borderRadius: "6px",
                      fontSize: "13px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="users"
                    stroke={chartColor}
                    fill={chartColor}
                    fillOpacity={0.1}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Activity Table */}
        <div className="rounded-lg border border-border bg-card">
          <div className="px-5 py-4 border-b border-border">
            <h3>Recent Activity</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="px-5 py-3 font-medium">Event</th>
                  <th className="px-5 py-3 font-medium">User</th>
                  <th className="px-5 py-3 font-medium hidden sm:table-cell">Status</th>
                  <th className="px-5 py-3 font-medium hidden md:table-cell">Time</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { event: "User registered", user: "alice@example.com", status: "completed", time: "2 min ago" },
                  { event: "Payment received", user: "bob@example.com", status: "completed", time: "15 min ago" },
                  { event: "Report generated", user: "carol@example.com", status: "pending", time: "1 hr ago" },
                  { event: "Settings updated", user: "dave@example.com", status: "completed", time: "3 hr ago" },
                  { event: "Login attempt", user: "eve@example.com", status: "failed", time: "5 hr ago" },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-border last:border-0">
                    <td className="px-5 py-3 font-medium">{row.event}</td>
                    <td className="px-5 py-3 text-muted-foreground">{row.user}</td>
                    <td className="px-5 py-3 hidden sm:table-cell">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${
                          row.status === "completed"
                            ? "bg-primary/10 text-primary"
                            : row.status === "pending"
                            ? "bg-warning/10 text-warning"
                            : "bg-destructive/10 text-destructive"
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-muted-foreground hidden md:table-cell">{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default AnalyticsDashboard;
