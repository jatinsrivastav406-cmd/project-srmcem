import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter } from 'wouter';

import { AppLayout } from '@/components/layout';
import Dashboard from '@/pages/dashboard';
import CoursesPage from '@/pages/courses/index';
import CourseDetailPage from '@/pages/courses/detail';
import StudentsPage from '@/pages/students/index';
import StudentDetailPage from '@/pages/students/detail';
import FeedbackPage from '@/pages/feedback/index';
import NewFeedbackPage from '@/pages/feedback/new';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function Router() {
  return (
    <AppLayout>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/courses" component={CoursesPage} />
        <Route path="/courses/:id" component={CourseDetailPage} />
        <Route path="/students" component={StudentsPage} />
        <Route path="/students/:id" component={StudentDetailPage} />
        <Route path="/feedback" component={FeedbackPage} />
        <Route path="/feedback/new" component={NewFeedbackPage} />
        <Route component={NotFound} />
      </Switch>
    </AppLayout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
