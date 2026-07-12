import React from "react";
import { useParams, Link } from "wouter";
import { 
  useGetCourse, 
  useGetCourseStats, 
  useListCourseFeedback,
  getGetCourseQueryKey,
  getGetCourseStatsQueryKey,
  getListCourseFeedbackQueryKey
} from "@workspace/api-client-react";
import { 
  ArrowLeft, 
  BookOpen, 
  Star, 
  User, 
  Calendar, 
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  Minus
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";

export default function CourseDetailPage() {
  const params = useParams();
  const id = parseInt(params.id || "0", 10);

  const { data: course, isLoading: isCourseLoading } = useGetCourse(id, {
    query: { enabled: !!id, queryKey: getGetCourseQueryKey(id) }
  });

  const { data: stats, isLoading: isStatsLoading } = useGetCourseStats(id, {
    query: { enabled: !!id, queryKey: getGetCourseStatsQueryKey(id) }
  });

  const { data: feedback, isLoading: isFeedbackLoading } = useListCourseFeedback(
    id, 
    { page: 1, page_size: 50 },
    { query: { enabled: !!id, queryKey: getListCourseFeedbackQueryKey(id, { page: 1, page_size: 50 }) } }
  );

  if (isCourseLoading || !course) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-24" />
        <div className="flex gap-6">
          <Skeleton className="h-32 w-full rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <Link href="/courses" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors group">
        <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
        Back to Courses
      </Link>

      <div className="bg-primary text-primary-foreground rounded-2xl p-8 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <BookOpen className="h-48 w-48" />
        </div>
        
        <div className="relative z-10">
          <div className="inline-flex items-center px-2.5 py-1 rounded bg-primary-foreground/20 text-primary-foreground text-xs font-mono font-medium mb-4 backdrop-blur-sm">
            {course.code}
          </div>
          <h1 className="text-4xl font-display font-semibold mb-4 tracking-tight max-w-3xl">
            {course.name}
          </h1>
          <div className="flex flex-wrap items-center gap-6 text-primary-foreground/80 text-sm">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              {course.instructor || "No Instructor Assigned"}
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {course.semester} {course.year}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Stats Column */}
        <div className="space-y-6">
          <div className="border border-border bg-card rounded-xl p-6 shadow-sm">
            <h3 className="font-display font-semibold mb-6 flex items-center gap-2">
              <Star className="h-5 w-5 text-accent" /> Course Rating
            </h3>
            
            {isStatsLoading || !stats ? (
              <Skeleton className="h-32" />
            ) : (
              <div className="text-center pb-6 border-b border-border mb-6">
                <div className="text-6xl font-display font-bold text-foreground mb-2 flex items-center justify-center gap-2">
                  {stats.average_rating ? stats.average_rating.toFixed(1) : "—"}
                  <Star className="h-8 w-8 text-accent fill-accent" />
                </div>
                <p className="text-muted-foreground text-sm font-mono">
                  Based on {stats.feedback_count} reviews
                </p>
              </div>
            )}

            {!isStatsLoading && stats && (
              <div className="space-y-3">
                {[5, 4, 3, 2, 1].map(star => {
                  const count = stats.rating_distribution?.[star.toString()] || 0;
                  const total = stats.feedback_count || 1;
                  const percentage = (count / total) * 100;
                  
                  return (
                    <div key={star} className="flex items-center gap-3 text-sm">
                      <div className="flex items-center gap-1 w-10 font-mono text-muted-foreground">
                        {star} <Star className="h-3 w-3" />
                      </div>
                      <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary rounded-full transition-all duration-1000"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <div className="w-8 text-right text-muted-foreground font-mono text-xs">
                        {count}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Feedback List Column */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-semibold text-xl">Recent Feedback</h3>
            <div className="text-sm text-muted-foreground bg-secondary px-3 py-1 rounded-full">
              {feedback?.total || 0} entries
            </div>
          </div>

          {isFeedbackLoading ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <Skeleton key={i} className="h-32 w-full rounded-xl" />
              ))}
            </div>
          ) : feedback?.items?.length ? (
            <div className="space-y-4">
              {feedback.items.map(item => (
                <FeedbackCard key={item.id} feedback={item} />
              ))}
            </div>
          ) : (
            <div className="border border-dashed border-border rounded-xl p-12 text-center text-muted-foreground">
              <MessageSquare className="h-10 w-10 mx-auto mb-4 opacity-20" />
              <p>No feedback recorded for this course yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function FeedbackCard({ feedback }: { feedback: any }) {
  const SentimentIcon = feedback.sentiment === "positive" ? ThumbsUp :
                        feedback.sentiment === "negative" ? ThumbsDown : Minus;
  
  const sentimentColor = feedback.sentiment === "positive" ? "text-emerald-600 bg-emerald-500/10 border-emerald-500/20" :
                         feedback.sentiment === "negative" ? "text-destructive bg-destructive/10 border-destructive/20" :
                         "text-muted-foreground bg-secondary border-border";

  return (
    <div className="p-6 rounded-xl border border-border bg-card shadow-sm hover:border-primary/30 transition-colors">
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-2 items-center">
          <div className="flex items-center text-accent">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`h-4 w-4 ${i < feedback.rating ? "fill-current" : "text-muted-foreground/30"}`} />
            ))}
          </div>
          <span className="text-xs text-muted-foreground ml-2">
            {format(new Date(feedback.created_at), "MMM d, yyyy")}
          </span>
        </div>
        
        {feedback.sentiment && (
          <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${sentimentColor}`}>
            <SentimentIcon className="h-3 w-3" />
            <span className="capitalize">{feedback.sentiment}</span>
          </div>
        )}
      </div>

      {feedback.title && (
        <h4 className="font-semibold text-foreground mb-2">{feedback.title}</h4>
      )}
      
      {feedback.comment && (
        <p className="text-muted-foreground text-sm leading-relaxed whitespace-pre-wrap">
          "{feedback.comment}"
        </p>
      )}

      <div className="mt-4 pt-4 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-2">
          <User className="h-3.5 w-3.5" />
          {feedback.anonymous ? "Anonymous Student" : `Student ID: ${feedback.student_id}`}
        </div>
      </div>
    </div>
  );
}
