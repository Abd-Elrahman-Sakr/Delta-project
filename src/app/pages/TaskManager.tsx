import { Plus, Filter, CheckCircle2, Circle, User, Calendar as CalendarIcon } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Checkbox } from '../components/ui/checkbox';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Label } from '../components/ui/label';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { useLanguage } from '../context/LanguageContext';

type Task = {
  id: number;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  assignedTo: string;
  assignedToAr: string;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  status: 'todo' | 'inProgress' | 'done';
  completed: boolean;
};

export function TaskManager() {
  const { t, direction } = useLanguage();
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: 'Complete System Architecture Design',
      titleAr: 'إكمال تصميم بنية النظام',
      description: 'Design the overall system architecture and create diagrams',
      descriptionAr: 'تصميم البنية العامة للنظام وإنشاء المخططات',
      assignedTo: 'Abdelrahman Sakr',
      assignedToAr: 'عبدالرحمن صقر',
      dueDate: 'March 5, 2026',
      priority: 'high',
      status: 'inProgress',
      completed: false,
    },
    {
      id: 2,
      title: 'Database Schema Implementation',
      titleAr: 'تنفيذ مخطط قاعدة البيانات',
      description: 'Create and implement the database schema with relationships',
      descriptionAr: 'إنشاء وتنفيذ مخطط قاعدة البيانات مع العلاقات',
      assignedTo: 'Sara Mohammed',
      assignedToAr: 'سارة محمد',
      dueDate: 'March 8, 2026',
      priority: 'high',
      status: 'todo',
      completed: false,
    },
    {
      id: 3,
      title: 'User Interface Mockups',
      titleAr: 'نماذج واجهة المستخدم',
      description: 'Design UI mockups for all main application screens',
      descriptionAr: 'تصميم نماذج واجهة المستخدم لجميع شاشات التطبيق الرئيسية',
      assignedTo: 'Fatima Ali',
      assignedToAr: 'فاطمة علي',
      dueDate: 'March 3, 2026',
      priority: 'medium',
      status: 'done',
      completed: true,
    },
    {
      id: 4,
      title: 'Literature Review Chapter',
      titleAr: 'فصل المراجعة الأدبية',
      description: 'Complete the literature review chapter with citations',
      descriptionAr: 'إكمال فصل المراجعة الأدبية مع الاستشهادات',
      assignedTo: 'Abdelrahman Sakr',
      assignedToAr: 'عبدالرحمن صقر',
      dueDate: 'March 12, 2026',
      priority: 'medium',
      status: 'inProgress',
      completed: false,
    },
    {
      id: 5,
      title: 'API Documentation',
      titleAr: 'توثيق واجهة برمجة التطبيقات',
      description: 'Document all API endpoints and parameters',
      descriptionAr: 'توثيق جميع نقاط نهاية واجهة برمجة التطبيقات والمعاملات',
      assignedTo: 'Sara Mohammed',
      assignedToAr: 'سارة محمد',
      dueDate: 'March 15, 2026',
      priority: 'low',
      status: 'todo',
      completed: false,
    },
  ]);

  const toggleTaskCompletion = (taskId: number) => {
    setTasks(tasks.map(task => 
      task.id === taskId 
        ? { ...task, completed: !task.completed, status: !task.completed ? 'done' : 'todo' }
        : task
    ));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'low':
        return 'bg-green-100 text-green-700 border-green-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'done':
        return 'bg-green-100 text-green-700';
      case 'inProgress':
        return 'bg-blue-100 text-blue-700';
      case 'todo':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{t('taskManager')}</h1>
          <p className="text-gray-600 mt-1">{t('projectTasks')}</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
              <Plus className="w-4 h-4" />
              {t('addTask')}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t('addTask')}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="task-title">Task Title</Label>
                <Input id="task-title" placeholder="Enter task title..." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="task-description">Description</Label>
                <Textarea
                  id="task-description"
                  placeholder="Enter task description..."
                  rows={4}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="task-assignee">Assign To</Label>
                  <Select>
                    <SelectTrigger id="task-assignee">
                      <SelectValue placeholder="Select member" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="abdo">Abdelrahman Sakr</SelectItem>
                      <SelectItem value="sara">Abdo Emad </SelectItem>
                      <SelectItem value="fatima">Fatima Ali</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="task-due-date">Due Date</Label>
                  <Input id="task-due-date" type="date" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="task-priority">{t('priority')}</Label>
                  <Select>
                    <SelectTrigger id="task-priority">
                      <SelectValue placeholder="Select priority" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high">{t('high')}</SelectItem>
                      <SelectItem value="medium">{t('medium')}</SelectItem>
                      <SelectItem value="low">{t('low')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="task-status">{t('status')}</Label>
                  <Select>
                    <SelectTrigger id="task-status">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todo">{t('todo')}</SelectItem>
                      <SelectItem value="inProgress">{t('inProgress')}</SelectItem>
                      <SelectItem value="done">{t('done')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                Create Task
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className={`flex items-center gap-2 ${direction === 'rtl' ? 'flex-row-reverse' : ''}`}>
            <Filter className="w-5 h-5 text-gray-500" />
            <div className="flex gap-2">
              <Button
                variant={filter === 'all' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('all')}
                className={filter === 'all' ? 'bg-blue-600 hover:bg-blue-700' : ''}
              >
                {t('filterAll')} ({tasks.length})
              </Button>
              <Button
                variant={filter === 'active' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('active')}
                className={filter === 'active' ? 'bg-blue-600 hover:bg-blue-700' : ''}
              >
                {t('filterActive')} ({tasks.filter(t => !t.completed).length})
              </Button>
              <Button
                variant={filter === 'completed' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilter('completed')}
                className={filter === 'completed' ? 'bg-blue-600 hover:bg-blue-700' : ''}
              >
                {t('filterCompleted')} ({tasks.filter(t => t.completed).length})
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tasks List */}
      <div className="space-y-3">
        {filteredTasks.map((task) => (
          <Card key={task.id} className={task.completed ? 'bg-gray-50' : ''}>
            <CardContent className="pt-6">
              <div className={`flex items-start gap-4 ${direction === 'rtl' ? 'flex-row-reverse' : ''}`}>
                <Checkbox
                  checked={task.completed}
                  onCheckedChange={() => toggleTaskCompletion(task.id)}
                  className="mt-1"
                />
                <div className="flex-1">
                  <div className={`flex items-start justify-between mb-2 ${direction === 'rtl' ? 'flex-row-reverse' : ''}`}>
                    <h3 className={`font-semibold text-gray-900 ${task.completed ? 'line-through text-gray-500' : ''}`}>
                      {direction === 'rtl' ? task.titleAr : task.title}
                    </h3>
                    <div className={`flex gap-2 ${direction === 'rtl' ? 'flex-row-reverse' : ''}`}>
                      <Badge variant="outline" className={getPriorityColor(task.priority)}>
                        {t(task.priority)}
                      </Badge>
                      <Badge className={getStatusColor(task.status)}>
                        {t(task.status)}
                      </Badge>
                    </div>
                  </div>
                  <p className={`text-sm text-gray-600 mb-3 ${task.completed ? 'line-through' : ''}`}>
                    {direction === 'rtl' ? task.descriptionAr : task.description}
                  </p>
                  <div className={`flex items-center gap-6 text-sm text-gray-600 ${direction === 'rtl' ? 'flex-row-reverse' : ''}`}>
                    <div className={`flex items-center gap-2 ${direction === 'rtl' ? 'flex-row-reverse' : ''}`}>
                      <User className="w-4 h-4" />
                      <span>{direction === 'rtl' ? task.assignedToAr : task.assignedTo}</span>
                    </div>
                    <div className={`flex items-center gap-2 ${direction === 'rtl' ? 'flex-row-reverse' : ''}`}>
                      <CalendarIcon className="w-4 h-4" />
                      <span>{task.dueDate}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
