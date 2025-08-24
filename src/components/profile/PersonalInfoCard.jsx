import React from 'react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/SupabaseAuthContext';

const PersonalInfoCard = ({ isEditing, profile, onProfileChange }) => {
    const { t } = useLanguage();
    const { user } = useAuth();
    
    const cities = [
        'Montréal', 'Québec', 'Laval', 'Gatineau', 'Longueuil', 'Sherbrooke',
        'Saguenay', 'Lévis', 'Trois-Rivières', 'Terrebonne', 'Saint-Jean-sur-Richelieu'
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
        >
            <Card>
                <CardHeader>
                    <CardTitle>Informations personnelles</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label htmlFor="firstName">{t('firstName')}</Label>
                            {isEditing ? (
                                <Input
                                    id="firstName"
                                    value={profile.first_name || ''}
                                    onChange={(e) => onProfileChange('first_name', e.target.value)}
                                    className="mt-1"
                                />
                            ) : (
                                <p className="mt-1 text-gray-900">{profile.first_name}</p>
                            )}
                        </div>
                        <div>
                            <Label htmlFor="lastName">{t('lastName')}</Label>
                            {isEditing ? (
                                <Input
                                    id="lastName"
                                    value={profile.last_name || ''}
                                    onChange={(e) => onProfileChange('last_name', e.target.value)}
                                    className="mt-1"
                                />
                            ) : (
                                <p className="mt-1 text-gray-900">{profile.last_name}</p>
                            )}
                        </div>
                    </div>

                    <div>
                        <Label htmlFor="email">{t('email')}</Label>
                        <p className="mt-1 text-gray-900">{user?.email}</p>
                    </div>

                    <div>
                        <Label htmlFor="phone">{t('phone')}</Label>
                        {isEditing ? (
                            <Input
                                id="phone"
                                type="tel"
                                value={profile.phone || ''}
                                onChange={(e) => onProfileChange('phone', e.target.value)}
                                className="mt-1"
                            />
                        ) : (
                            <p className="mt-1 text-gray-900">{profile.phone}</p>
                        )}
                    </div>

                    <div>
                        <Label htmlFor="city">{t('city')}</Label>
                        {isEditing ? (
                            <Select 
                                value={profile.city || 'none'} 
                                onValueChange={(value) => onProfileChange('city', value === 'none' ? null : value)}
                            >
                                <SelectTrigger className="mt-1">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="none" disabled>Sélectionnez une ville</SelectItem>
                                    {cities.map(city => (
                                        <SelectItem key={city} value={city}>{city}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        ) : (
                            <p className="mt-1 text-gray-900">{profile.city || 'Non spécifié'}</p>
                        )}
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
};

export default PersonalInfoCard;