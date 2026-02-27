import { Calendar, Clock, Video, Plus, FileText } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Label } from '../components/ui/label';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { useLanguage } from '../context/LanguageContext';

export function Meetings() {
  const { t, direction } = useLanguage();

  const upcomingMeetings = [
    {
      id: 1,
      title: 'Progress Review Meeting',
      titleAr: 'اجتماع مراجعة التقدم',
      supervisor: 'Dr. Mohammed Al-Ali',
      supervisorAr: 'د. محمد العلي',
      date: 'March 3, 2026',
      time: '10:00 AM',
      type: 'In-Person',
      typeAr: 'حضوري',
      location: 'Office 302',
      locationAr: 'مكتب 302',
    },
    {
      id: 2,
      title: 'Technical Discussion',
      titleAr: 'نقاش تقني',
      supervisor: 'Dr. Mohammed Al-Ali',
      supervisorAr: 'د. محمد العلي',
      date: 'March 10, 2026',
      time: '2:00 PM',
      type: 'Online',
      typeAr: 'عن بُعد',
      location: 'Zoom Meeting',
      locationAr: 'اجتماع زووم',
    },
  ];

  const pastMeetings = [
    {
      id: 1,
      title: 'Initial Planning',
      titleAr: 'التخطيط الأولي',
      date: 'Feb 24, 2026',
      duration: '45 min',
      notes: 'Discussed project scope and timeline. Agreed on deliverables for next phase.',
      notesAr: 'تمت مناقشة نطاق المشروع والجدول الزمني. تم الاتفاق على التسليمات للمرحلة القادمة.',
    },
    {
      id: 2,
      title: 'Literature Review Discussion',
      titleAr: 'مناقشة المراجعة الأدبية',
      date: 'Feb 17, 2026',
      duration: '60 min',
      notes: 'Reviewed research papers and methodology. Suggestions for additional sources.',
      notesAr: 'تمت مراجعة الأوراق البحثية والمنهجية. اقتراحات لمصادر إضافية.',
    },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{t('meetingsPage')}</h1>
          <p className="text-gray-600 mt-1">Manage your supervision sessions</p>
        </div>
        <div className="flex gap-3">
          <Dialog>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
                <Plus className="w-4 h-4" />
                {t('logMeeting')}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t('logMeeting')}</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="meeting-date">Date</Label>
                  <Input id="meeting-date" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="meeting-duration">Duration (minutes)</Label>
                  <Input id="meeting-duration" type="number" placeholder="60" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="meeting-notes">{t('meetingNotes')}</Label>
                  <Textarea
                    id="meeting-notes"
                    placeholder="Enter meeting notes and key discussion points..."
                    rows={6}
                  />
                </div>
                <Button className="w-full bg-blue-600 hover:bg-blue-700">
                  Save Meeting Log
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          <Button variant="outline" className="gap-2">
            <Calendar className="w-4 h-4" />
            {t('scheduleMeeting')}
          </Button>
        </div>
      </div>

      {/* Upcoming Sessions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-600" />
            {t('upcomingSessions')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {upcomingMeetings.map((meeting) => (
              <div
                key={meeting.id}
                className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 transition-colors"
              >
                <div className={`flex items-start justify-between ${direction === 'rtl' ? 'flex-row-reverse' : ''}`}>
                  <div className="flex-1">
                    <div className={`flex items-center gap-3 mb-2 ${direction === 'rtl' ? 'flex-row-reverse' : ''}`}>
                      <h3 className="font-semibold text-gray-900 text-lg">
                        {direction === 'rtl' ? meeting.titleAr : meeting.title}
                      </h3>
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        {direction === 'rtl' ? meeting.typeAr : meeting.type}
                      </Badge>
                    </div>
                    <p className="text-gray-600 mb-3">
                      {direction === 'rtl' ? meeting.supervisorAr : meeting.supervisor}
                    </p>
                    <div className={`flex items-center gap-6 text-sm text-gray-600 ${direction === 'rtl' ? 'flex-row-reverse' : ''}`}>
                      <div className={`flex items-center gap-2 ${direction === 'rtl' ? 'flex-row-reverse' : ''}`}>
                        <Calendar className="w-4 h-4" />
                        <span>{meeting.date}</span>
                      </div>
                      <div className={`flex items-center gap-2 ${direction === 'rtl' ? 'flex-row-reverse' : ''}`}>
                        <Clock className="w-4 h-4" />
                        <span>{meeting.time}</span>
                      </div>
                      <div className={`flex items-center gap-2 ${direction === 'rtl' ? 'flex-row-reverse' : ''}`}>
                        <Video className="w-4 h-4" />
                        <span>{direction === 'rtl' ? meeting.locationAr : meeting.location}</span>
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Past Meetings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-gray-600" />
            {t('pastMeetings')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {pastMeetings.map((meeting) => (
              <div
                key={meeting.id}
                className="p-4 bg-gray-50 border border-gray-200 rounded-lg"
              >
                <div className={`flex items-start justify-between mb-3 ${direction === 'rtl' ? 'flex-row-reverse' : ''}`}>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {direction === 'rtl' ? meeting.titleAr : meeting.title}
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      {meeting.date} • {meeting.duration}
                    </p>
                  </div>
                  <Badge variant="secondary" className="bg-green-100 text-green-700">
                    {t('completed')}
                  </Badge>
                </div>
                <div className="bg-white p-3 rounded border border-gray-200">
                  <p className="text-sm font-medium text-gray-700 mb-1">{t('meetingNotes')}:</p>
                  <p className="text-sm text-gray-600">
                    {direction === 'rtl' ? meeting.notesAr : meeting.notes}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
