import React from "react";
import { useParams, Link } from "wouter";
import { 
  useGetStudent, 
  useListStudentFeedback,
  getGetStudentQueryKey,
  getListStudentFeedbackQueryKey
} from "@workspace/api-client-react";
import { 
  ArrowLeft, 
  User, 
  Mail, 
  GraduationCap, 
  Hash, 
  MessageSquare,
  Star,
  ThumbsUp,
  ThumbsDown,
  Minus
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";

export default function StudentDetailPage() {
  const params = useParams();
  const id = parseInt(params.id || "0", 10);

  const { data: student, isLoading: isStudentLoading } = useGetStudent(id, {
    query: { enabled: !!id, queryKey: getGetStudentQueryKey(id) }
  });

  const { data: feedback, isLoading: isFeedbackLoading } = useListStudentFeedback(
    id, 
    { page: 1, page_size: 50 },
    { query: { enabled: !!id, queryKey: getListStudentFeedbackQueryKey(id, { page: 1, page_size: 50 }) } }
  );

  if (isStudentLoading || !student) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-24" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Skeleton className="h-64 rounded-xl" />
          <Skeleton className="h-96 lg:col-span-2 rounded-xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <Link href="/students" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors group">
        <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
        Back to Directory
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Column */}
        <div className="space-y-6">
          <div className="border border-border bg-card rounded-xl p-8 shadow-sm text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-24 bg-secondary/50"></div>
            
            <div className="relative z-10">
              <div className="mx-auto w-24 h-24 rounded-full bg-primary flex items-center justify-center text-3xl font-display font-bold text-primary-foreground border-4 border-card shadow-sm mb-4">
                {student.name.charAt(0)}
              </div>
              
              <h2 className="text-2xl font-display font-semibold mb-1">{student.name}</h2>
              <div className="inline-flex items-center px-2 py-0.5 rounded bg-secondary text-secondary-foreground text-xs font-mono font-medium mb-6">
                {student.student_number || "No ID"}
              </div>

              <div className="space-y-4 text-left">
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <a href={`mailto:${student.email}`} className="hover:text-foreground hover:underline transition-colors truncate">
                    {student.email}
                  </a>
                </div>
                {student.department && (
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <GraduationCap className="h-4 w-4" />
                    <span>{student.department}</span>
                  </div>
                )}
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Hash className="h-4 w-4" />
                  <span>Joined {format(new Date(student.created_at), "MMMM yyyy")}</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="border border-border bg-card rounded-xl p-6 shadow-sm">
            <h3 className="font-medium text-sm text-muted-foreground mb-4">Feedback Activity</h3>
            <div className="flex items-center justify-between">
              <span className="text-3xl font-display font-semibold">{feedback?.total || 0}</span>
              <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground">
                <MessageSquare className="h-5 w-5" />
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-2">Submissions to date</p>
          </div>
        </div>

        {/* Feedback History Column */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-semibold text-xl">Feedback History</h3>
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
                <StudentFeedbackCard key={item.id} feedback={item} />
              ))}
            </div>
          ) : (
            <div className="border border-dashed border-border rounded-xl p-12 text-center text-muted-foreground">
              <MessageSquare className="h-10 w-10 mx-auto mb-4 opacity-20" />
              <p>This student hasn't submitted any feedback yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StudentFeedbackCard({ feedback }: { feedback: any }) {
  const SentimentIcon = feedback.sentiment === "positive" ? ThumbsUp :
                        feedback.sentiment === "negative" ? ThumbsDown : Minus;
  
  return (
    <div className="p-6 rounded-xl border border-border bg-card shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
          <Link href={`/courses/${feedback.course_id}`} className="font-medium text-primary hover:underline flex items-center gap-1.5 text-sm">
            Course #{feedback.course_id}
          </Link>
          <div className="hidden sm:block w-1 h-1 rounded-full bg-border"></div>
          <div className="flex items-center text-accent">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={`h-3.5 w-3.5 ${i < feedback.rating ? "fill-current" : "text-muted-foreground/30"}`} />
            ))}
          </div>
        </div>
        <div className="text-xs text-muted-foreground font-mono">
          {format(new Date(feedback.created_at), "MMM d, yyyy")}
        </div>
      </div>

      {feedback.title && (
        <h4 className="font-semibold text-foreground mb-2 text-lg">{feedback.title}</h4>
      )}
      
      {feedback.comment && (
        <p className="text-muted-foreground text-sm leading-relaxed">
          "{feedback.comment}"
        </p>
      )}

      {feedback.sentiment && (
        <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <SentimentIcon className="h-3.5 w-3.5" />
            <span className="capitalize">{feedback.sentiment} Sentiment</span>
          </div>
          {feedback.anonymous && (
            <span className="text-xs bg-secondary px-2 py-0.5 rounded text-muted-foreground">
              Submitted Anonymously
            </span>
          )}
        </div>
      )}
    </div>
  );
}
