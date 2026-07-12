import React from "react";
import { Link } from "wouter";
import { useListFeedback } from "@workspace/api-client-react";
import { MessageSquare, Star, Search, Filter, ThumbsUp, ThumbsDown, Minus } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";

export default function FeedbackPage() {
  const { data, isLoading } = useListFeedback({
    page: 1,
    page_size: 50,
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-semibold tracking-tight">Feedback Inbox</h1>
          <p className="text-muted-foreground mt-1">Review and analyze student submissions across all courses.</p>
        </div>
        <Link 
          href="/feedback/new"
          className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-4 py-2 border border-primary rounded-md text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm"
        >
          Submit Entry
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search feedback titles or contents..." 
            className="pl-9 bg-card border-border shadow-sm h-10 w-full md:max-w-md"
          />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 border border-border bg-card rounded-md text-sm font-medium hover:bg-secondary transition-colors h-10 shadow-sm">
            <Filter className="h-4 w-4" />
            Filters
          </button>
        </div>
      </div>

      <div className="border border-border bg-card rounded-xl shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="divide-y divide-border">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="p-6">
                <Skeleton className="h-5 w-48 mb-4" />
                <Skeleton className="h-4 w-full max-w-2xl" />
              </div>
            ))}
          </div>
        ) : data?.items?.length ? (
          <div className="divide-y divide-border">
            {data.items.map((item) => (
              <FeedbackRow key={item.id} feedback={item} />
            ))}
          </div>
        ) : (
          <div className="p-12 text-center text-muted-foreground">
            <MessageSquare className="h-10 w-10 mx-auto mb-4 opacity-20" />
            <p>No feedback entries found.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function FeedbackRow({ feedback }: { feedback: any }) {
  const SentimentIcon = feedback.sentiment === "positive" ? ThumbsUp :
                        feedback.sentiment === "negative" ? ThumbsDown : Minus;
  
  return (
    <div className="p-6 hover:bg-secondary/30 transition-colors flex flex-col sm:flex-row gap-6">
      <div className="sm:w-48 flex-shrink-0 flex sm:flex-col items-center sm:items-start justify-between sm:justify-start gap-2">
        <div className="flex items-center text-accent">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={`h-4 w-4 ${i < feedback.rating ? "fill-current" : "text-muted-foreground/30"}`} />
          ))}
        </div>
        <div className="text-xs text-muted-foreground font-mono">
          {format(new Date(feedback.created_at), "MMM d, yyyy")}
        </div>
        {feedback.sentiment && (
          <div className="hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground mt-2">
            <SentimentIcon className="h-3.5 w-3.5" />
            <span className="capitalize">{feedback.sentiment}</span>
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-2">
          {feedback.title && (
            <h4 className="font-semibold text-foreground text-lg truncate">
              {feedback.title}
            </h4>
          )}
          {feedback.anonymous && (
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-secondary text-secondary-foreground uppercase tracking-wider">
              Anonymous
            </span>
          )}
        </div>
        
        {feedback.comment && (
          <p className="text-muted-foreground text-sm line-clamp-2 leading-relaxed mb-3">
            {feedback.comment}
          </p>
        )}

        <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground">
          <Link href={`/courses/${feedback.course_id}`} className="hover:text-primary transition-colors flex items-center gap-1">
            Course ID: {feedback.course_id}
          </Link>
          {!feedback.anonymous && feedback.student_id && (
            <>
              <span className="w-1 h-1 rounded-full bg-border"></span>
              <Link href={`/students/${feedback.student_id}`} className="hover:text-primary transition-colors">
                Student ID: {feedback.student_id}
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
