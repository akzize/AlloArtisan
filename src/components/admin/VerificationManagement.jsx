import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';

const VerificationManagement = () => {
    const { toast } = useToast();
    const { t } = useLanguage();

    const pendingVerifications = [
        { id: 1, name: 'Jean Gagnon', specialty: 'Plomberie', city: 'Québec', submittedDate: '2024-03-10', documents: ['RBQ', 'Assurance'] },
        { id: 2, name: 'Lucie Bouchard', specialty: 'Électricité', city: 'Montréal', submittedDate: '2024-03-09', documents: ['CCQ', 'Formation'] }
    ];
    
    const handleFeatureClick = (feature) => {
        toast({ title: t('notImplemented') });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Vérifications en attente</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {pendingVerifications.map((verification) => (
                        <div key={verification.id} className="flex items-center justify-between p-4 border rounded-lg">
                            <div>
                                <h4 className="font-semibold">{verification.name}</h4>
                                <p className="text-sm text-gray-600">{verification.specialty} - {verification.city}</p>
                                <p className="text-xs text-gray-500">Soumis le {verification.submittedDate}</p>
                                <div className="flex gap-1 mt-2">
                                    {verification.documents.map((doc, index) => (
                                        <Badge key={index} variant="outline" className="text-xs">{doc}</Badge>
                                    ))}
                                </div>
                            </div>
                            <div className="flex space-x-2">
                                <Button variant="outline" size="sm" onClick={() => handleFeatureClick('reject-verification')}>Rejeter</Button>
                                <Button size="sm" onClick={() => handleFeatureClick('approve-verification')}>Approuver</Button>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
};

export default VerificationManagement;