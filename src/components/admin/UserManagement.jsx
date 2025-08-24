import React from 'react';
import { Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';

const UserManagement = () => {
    const { toast } = useToast();
    const { t } = useLanguage();

    const recentUsers = [
        { id: 1, name: 'Marie Dubois', email: 'marie@example.com', type: 'client', joinDate: '2024-03-15', status: 'active' },
        { id: 2, name: 'Pierre Martin', email: 'pierre@example.com', type: 'artisan', joinDate: '2024-03-14', status: 'pending' },
        { id: 3, name: 'Sophie Tremblay', email: 'sophie@example.com', type: 'artisan', joinDate: '2024-03-13', status: 'active' }
    ];
    
    const handleFeatureClick = (feature) => {
        toast({ title: t('notImplemented') });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center justify-between">
                    Gestion des utilisateurs
                    <Button onClick={() => handleFeatureClick('export-users')}>
                        Exporter
                    </Button>
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {recentUsers.map((user) => (
                        <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 bg-gray-300 rounded-full"></div>
                                <div>
                                    <h4 className="font-semibold">{user.name}</h4>
                                    <p className="text-sm text-gray-600">{user.email}</p>
                                    <p className="text-xs text-gray-500">Inscrit le {user.joinDate}</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Badge variant={user.type === 'artisan' ? 'default' : 'secondary'}>{user.type}</Badge>
                                <Badge variant={user.status === 'active' ? 'default' : 'secondary'}>{user.status}</Badge>
                                <Button variant="outline" size="sm" onClick={() => handleFeatureClick('view-user')}>
                                    <Eye className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
};

export default UserManagement;