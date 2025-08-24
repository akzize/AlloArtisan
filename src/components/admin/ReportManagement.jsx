import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';

const ReportManagement = () => {
    const { toast } = useToast();
    const { t } = useLanguage();

    const reportedProfiles = [
        { id: 1, reportedUser: 'Marc Dubois', reportedBy: 'Client anonyme', reason: 'Service non conforme', date: '2024-03-12', status: 'investigating' },
        { id: 2, reportedUser: 'Julie Martin', reportedBy: 'Pierre L.', reason: 'Communication inappropriée', date: '2024-03-11', status: 'resolved' }
    ];
    
    const handleFeatureClick = (feature) => {
        toast({ title: t('notImplemented') });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Signalements</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {reportedProfiles.map((report) => (
                        <div key={report.id} className="flex items-center justify-between p-4 border rounded-lg">
                            <div>
                                <h4 className="font-semibold">{report.reportedUser}</h4>
                                <p className="text-sm text-gray-600">Signalé par: {report.reportedBy}</p>
                                <p className="text-sm text-gray-600">Raison: {report.reason}</p>
                                <p className="text-xs text-gray-500">{report.date}</p>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Badge variant={report.status === 'resolved' ? 'default' : 'secondary'}>{report.status}</Badge>
                                <Button variant="outline" size="sm" onClick={() => handleFeatureClick('investigate-report')}>Examiner</Button>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
};

export default ReportManagement;