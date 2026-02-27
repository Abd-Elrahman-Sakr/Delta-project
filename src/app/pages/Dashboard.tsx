import { Mail, Clock, CheckCircle2, Circle, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';
import { useLanguage } from '../context/LanguageContext';

export function Dashboard() {
  const { t, direction } = useLanguage();

  const roadmapSteps = [
    { id: 1, title: t('proposalSubmission'), status: 'completed', date: 'Sep 2025' },
    { id: 2, title: t('literatureReview'), status: 'completed', date: 'Nov 2025' },
    { id: 3, title: t('development'), status: 'inProgress', date: 'Dec 2025 - Mar 2026' },
    { id: 4, title: t('testing'), status: 'upcoming', date: 'Apr 2026' },
    { id: 5, title: t('finalPresentation'), status: 'upcoming', date: 'May 2026' },
  ];

  const deadlines = [
    { task: 'Chapter 3 Draft', date: 'March 5, 2026', priority: 'high' },
    { task: 'Weekly Meeting', date: 'March 3, 2026', priority: 'medium' },
    { task: 'System Testing', date: 'March 15, 2026', priority: 'medium' },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">{t('dashboard')}</h1>
        <p className="text-gray-600 mt-1">{t('welcome')},  Abd Elrahman Sakr </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">
              {t('currentSemester')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">{t('semester')}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">{t('gpa')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">3.85</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">
              {t('completedCredits')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">126/132</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-gray-600">
              Project Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">65%</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Academic Progress Roadmap */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <span>{t('academicProgress')}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {roadmapSteps.map((step, index) => (
                <div key={step.id} className="relative">
                  <div className={`flex items-start gap-4 ${direction === 'rtl' ? 'flex-row-reverse' : ''}`}>
                    <div className="flex flex-col items-center">
                      {step.status === 'completed' ? (
                        <CheckCircle2 className="w-8 h-8 text-green-500 flex-shrink-0" />
                      ) : step.status === 'inProgress' ? (
                        <AlertCircle className="w-8 h-8 text-blue-500 flex-shrink-0" />
                      ) : (
                        <Circle className="w-8 h-8 text-gray-300 flex-shrink-0" />
                      )}
                      {index < roadmapSteps.length - 1 && (
                        <div
                          className={`w-0.5 h-16 mt-2 ${
                            step.status === 'completed' ? 'bg-green-500' : 'bg-gray-200'
                          }`}
                        />
                      )}
                    </div>
                    <div className="flex-1 pb-8">
                      <div className={`flex items-center justify-between ${direction === 'rtl' ? 'flex-row-reverse' : ''}`}>
                        <h3 className="font-semibold text-gray-900">{step.title}</h3>
                        <Badge
                          variant={
                            step.status === 'completed'
                              ? 'default'
                              : step.status === 'inProgress'
                              ? 'secondary'
                              : 'outline'
                          }
                          className={
                            step.status === 'completed'
                              ? 'bg-green-100 text-green-700 hover:bg-green-100'
                              : step.status === 'inProgress'
                              ? 'bg-blue-100 text-blue-700 hover:bg-blue-100'
                              : ''
                          }
                        >
                          {t(step.status)}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">{step.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Supervisor Assignment */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>{t('supervisorAssignment')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-700 font-bold text-xl">DM</span>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">عبدالرحمن صقر</h3>
                  <p className="text-sm text-gray-600">{t('yourSupervisor')}</p>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div>
                  <p className="text-sm text-gray-600">{t('department')}</p>
                  <p className="font-medium text-gray-900">{t('computerScience')}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">{t('email')}</p>
                  <p className="font-medium text-gray-900">sakrabdo314@gmail.com</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">{t('officeHours')}</p>
                  <p className="font-medium text-gray-900">Sun, Tue: 10:00 - 12:00</p>
                </div>
              </div>

              <Button className="w-full bg-blue-600 hover:bg-blue-700 gap-2 mt-4">
                <Mail className="w-4 h-4" />
                {t('contactSupervisor')}
              </Button>
            </CardContent>
          </Card>

          {/* Upcoming Deadlines */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                {t('upcomingDeadlines')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {deadlines.map((deadline, index) => (
                  <div
                    key={index}
                    className="flex items-start justify-between pb-3 border-b border-gray-100 last:border-0 last:pb-0"
                  >
                    <div>
                      <p className="font-medium text-gray-900">{deadline.task}</p>
                      <p className="text-sm text-gray-500">{deadline.date}</p>
                    </div>
                    <Badge
                      variant={deadline.priority === 'high' ? 'destructive' : 'secondary'}
                      className={deadline.priority === 'medium' ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-100' : ''}
                    >
                      {deadline.priority}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
