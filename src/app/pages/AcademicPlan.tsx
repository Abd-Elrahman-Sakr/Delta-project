import { BookOpen } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { useLanguage } from '../context/LanguageContext';

export function AcademicPlan() {
  const { t } = useLanguage();

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">{t('academicPlan')}</h1>
        <p className="text-gray-600 mt-1">View your academic plan and course requirements</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-600" />
            Academic Plan Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">Academic plan content coming soon...</p>
        </CardContent>
      </Card>
    </div>
  );
}
