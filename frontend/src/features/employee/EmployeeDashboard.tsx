import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { Button } from '../../components/ui/button';
import {
  CheckSquare,
  CheckCircle,
  Calendar,
  Clock,
  Sparkles,
} from 'lucide-react';

export function EmployeeDashboard() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-semibold text-charcoal-900">My Dashboard</h1>
        <p className="text-sm text-charcoal-500">
          Your personal workspace
        </p>
      </div>

      {/* Personal KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <PersonalKPICard
          title="Assigned Tasks"
          value="06"
          icon={CheckSquare}
          color="primary"
        />
        <PersonalKPICard
          title="Completed Tasks"
          value="12"
          icon={CheckCircle}
          color="success"
        />
        <PersonalKPICard
          title="Upcoming Deadlines"
          value="03"
          icon={Clock}
          color="warning"
        />
        <PersonalKPICard
          title="Leave Balance"
          value="08 days"
          icon={Calendar}
          color="forest"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Today's Schedule</CardTitle>
            <CardDescription>Your tasks and meetings</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <ScheduleItem
                time="09:30 – 10:00"
                title="Team stand-up"
                type="Meeting"
                department="Engineering"
              />
              <ScheduleItem
                time="10:30 – 13:00"
                title="API development"
                type="Project task"
                department="Project Atlas"
              />
              <ScheduleItem
                time="14:00 – 15:00"
                title="Code review"
                type="Project task"
                department="Project Atlas"
              />
            </div>
          </CardContent>
        </Card>

        {/* My Work Progress */}
        <Card>
          <CardHeader>
            <CardTitle>My Work Progress</CardTitle>
            <CardDescription>Approved completion</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center">
            <div className="relative w-32 h-32">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="none"
                  className="text-charcoal-100"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="56"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray="351.86"
                  strokeDashoffset="98.52"
                  className="text-primary"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-charcoal-900">72%</span>
              </div>
            </div>
            <p className="text-sm text-charcoal-500 mt-4">Overall approved completion</p>
          </CardContent>
        </Card>
      </div>

      {/* AI Work Assistant */}
      <Card className="bg-gradient-to-br from-forest/5 to-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            AI Work Assistant
          </CardTitle>
          <CardDescription>
            Get help understanding tasks, schedules and workplace policies
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Ask about your tasks, schedule, or policies..."
              className="flex-1 rounded-lg border border-charcoal-200 bg-white px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button>Ask</Button>
          </div>
          <div className="mt-4 flex gap-2 flex-wrap">
            <Badge variant="outline" className="cursor-pointer hover:bg-charcoal-50">
              What tasks are due this week?
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-charcoal-50">
              Explain my current task
            </Badge>
            <Badge variant="outline" className="cursor-pointer hover:bg-charcoal-50">
              Leave policy
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Assigned Tasks */}
      <Card>
        <CardHeader>
          <CardTitle>Assigned Tasks</CardTitle>
          <CardDescription>Your current assignments</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <TaskCard
              title="Implement authentication API"
              project="Platform Modernization"
              priority="High"
              progress={45}
              deadline="Dec 31, 2026"
            />
            <TaskCard
              title="Design user dashboard"
              project="Customer Portal"
              priority="Medium"
              progress={72}
              deadline="Jan 5, 2027"
            />
            <TaskCard
              title="Optimize database queries"
              project="Infrastructure Upgrade"
              priority="Low"
              progress={20}
              deadline="Jan 10, 2027"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Helper Components
function PersonalKPICard({
  title,
  value,
  icon: Icon,
  color,
}: {
  title: string;
  value: string;
  icon: any;
  color: string;
}) {
  const colorClasses = {
    forest: 'bg-forest',
    primary: 'bg-primary',
    success: 'bg-success',
    warning: 'bg-warning',
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-medium text-charcoal-600">{title}</p>
            <h3 className="text-3xl font-bold text-charcoal-900 mt-2">{value}</h3>
          </div>
          <div className={`p-3 rounded-lg ${colorClasses[color as keyof typeof colorClasses]}`}>
            <Icon className="h-6 w-6 text-white" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function ScheduleItem({
  time,
  title,
  type,
  department,
}: {
  time: string;
  title: string;
  type: string;
  department: string;
}) {
  return (
    <div className="flex items-start gap-4 p-4 rounded-lg border border-border hover:bg-charcoal-50 transition-colors">
      <div className="text-sm font-medium text-charcoal-900 min-w-[140px]">
        {time}
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium text-charcoal-900">{title}</p>
        <div className="flex items-center gap-2 mt-1">
          <Badge variant="outline" className="text-xs">
            {type}
          </Badge>
          <span className="text-xs text-charcoal-500">{department}</span>
        </div>
      </div>
    </div>
  );
}

function TaskCard({
  title,
  project,
  priority,
  progress,
  deadline,
}: {
  title: string;
  project: string;
  priority: string;
  progress: number;
  deadline: string;
}) {
  const priorityColors = {
    High: 'danger',
    Medium: 'warning',
    Low: 'info',
  };

  return (
    <div className="p-4 rounded-lg border border-border hover:bg-charcoal-50 transition-colors">
      <div className="flex items-start justify-between mb-2">
        <div>
          <p className="text-sm font-medium text-charcoal-900">{title}</p>
          <p className="text-xs text-charcoal-500 mt-1">{project}</p>
        </div>
        <Badge variant={priorityColors[priority as keyof typeof priorityColors] as any}>
          {priority}
        </Badge>
      </div>
      <div className="mt-3">
        <div className="flex items-center justify-between text-xs text-charcoal-500 mb-1">
          <span>Progress</span>
          <span>{progress}%</span>
        </div>
        <Progress value={progress} />
      </div>
      <div className="mt-2 flex items-center gap-2 text-xs text-charcoal-500">
        <Clock className="h-3 w-3" />
        <span>Due: {deadline}</span>
      </div>
    </div>
  );
}
