import React from "react";
import { Link } from "wouter";
import { useGetFeedbackStats } from "@workspace/api-client-react";
import { 
  BarChart3, 
  TrendingUp, 
  MessageSquare, 
  Star,
  ArrowRight,
  BookOpen
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from "recharts";

export default function Dashboard() {
  const { data: stats, isLoading } = useGetFeedbackStats();

  if (isLoading || !stats) {
    return (
      <div className="space-y-6 animate-in fade-in duration-500">
        <div>
          <h1 className="text-3xl font-display font-semibold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Overview of portal activity and metrics.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Skeleton className="h-96 rounded-xl lg:col-span-2" />
          <Skeleton className="h-96 rounded-xl" />
        </div>
      </div>
    );
  }

  // Format rating distribution for Recharts
  const distributionData = Object.entries(stats.rating_distribution || {}).map(([rating, count]) => ({
    rating: `${rating} Star`,
    count: count as number,
  }));

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-semibold tracking-tight text-foreground mb-1">
            Global Snapshot
          </h1>
          <p className="text-muted-foreground text-sm">
            Aggregate feedback metrics for the current academic session.
          </p>
        </div>
        <Link 
          href="/feedback/new"
          className="inline-flex items-center justify-center gap-2 bg-foreground text-background px-4 py-2.5 rounded-md text-sm font-medium hover:bg-foreground/90 transition-colors"
        >
          Generate Report
        </Link>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Total Submissions" 
          value={stats.total_feedback.toString()} 
          icon={MessageSquare} 
          trend="+12%" 
        />
        <StatCard 
          title="Average Rating" 
          value={stats.average_rating ? stats.average_rating.toFixed(2) : "—"} 
          icon={Star} 
          subtitle="Out of 5.0"
        />
        <StatCard 
          title="Recent Feedback" 
          value={stats.recent_feedback_count.toString()} 
          icon={BarChart3} 
          subtitle="Last 30 days"
        />
        <StatCard 
          title="Top Performing" 
          value={stats.top_courses?.[0] ? String((stats.top_courses[0] as any).course_code) : "—"} 
          icon={TrendingUp} 
          subtitle="Highest rated course"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="lg:col-span-2 border border-border bg-card rounded-xl p-6 shadow-sm">
          <h3 className="font-display font-semibold mb-6">Rating Distribution</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={distributionData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="rating" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }} 
                />
                <Tooltip 
                  cursor={{ fill: "hsl(var(--secondary))" }}
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))", 
                    borderColor: "hsl(var(--border))",
                    borderRadius: "0.5rem",
                    boxShadow: "var(--shadow-md)"
                  }}
                />
                <Bar 
                  dataKey="count" 
                  fill="hsl(var(--primary))" 
                  radius={[4, 4, 0, 0]} 
                  barSize={40}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Courses List */}
        <div className="border border-border bg-card rounded-xl p-6 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display font-semibold">Top Courses</h3>
            <Link href="/courses" className="text-xs font-medium text-primary hover:underline flex items-center gap-1">
              View all <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          
          <div className="flex-1 flex flex-col gap-4">
            {stats.top_courses && stats.top_courses.length > 0 ? (
              stats.top_courses.slice(0, 5).map((course: any, idx) => (
                <Link 
                  key={course.course_id ?? idx} 
                  href={`/courses/${course.course_id}`}
                  className="group flex items-center justify-between p-3 rounded-lg border border-transparent hover:border-border hover:bg-secondary/30 transition-colors -mx-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded bg-secondary flex items-center justify-center text-primary">
                      <BookOpen className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-medium text-sm group-hover:text-primary transition-colors">
                        {course.course_code}
                      </p>
                      <p className="text-xs text-muted-foreground truncate max-w-[150px]">
                        {course.course_name}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 justify-end text-sm font-semibold">
                      {course.average_rating?.toFixed(2)}
                      <Star className="h-3 w-3 text-accent fill-accent" />
                    </div>
                    <p className="text-xs text-muted-foreground font-mono mt-0.5">
                      {course.feedback_count} reviews
                    </p>
                  </div>
                </Link>
              ))
            ) : (
              <div className="flex-1 flex items-center justify-center text-sm text-muted-foreground">
                No course data available
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, trend, subtitle }: { title: string, value: string, icon: any, trend?: string, subtitle?: string }) {
  return (
    <div className="p-6 border border-border bg-card rounded-xl shadow-sm relative overflow-hidden group">
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 group-hover:scale-110 transition-all duration-500">
        <Icon className="h-16 w-16 text-primary" />
      </div>
      <div className="flex justify-between items-start mb-4 relative z-10">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        <Icon className="h-4 w-4 text-primary" />
      </div>
      <div className="relative z-10">
        <p className="text-3xl font-display font-semibold tracking-tight">{value}</p>
        {trend && (
          <p className="text-xs font-medium text-accent mt-2 flex items-center gap-1">
            <TrendingUp className="h-3 w-3" />
            {trend} <span className="text-muted-foreground font-normal ml-1">vs last term</span>
          </p>
        )}
        {subtitle && (
          <p className="text-xs text-muted-foreground mt-2">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
