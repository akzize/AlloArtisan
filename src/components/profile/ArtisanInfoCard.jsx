import React from 'react';
import { motion } from 'framer-motion';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Globe } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '@/contexts/SupabaseAuthContext';

const ArtisanInfoCard = ({ isEditing, artisanProfile, onArtisanProfileChange, categories }) => {
    const { t, language } = useLanguage();
    const { user } = useAuth();
    
    if (!artisanProfile) return null;
    
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
        >
            <Card>
                <CardHeader>
                    <CardTitle>Informations professionnelles</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label htmlFor="specialty">{t('specialty')}</Label>
                        {isEditing ? (
                            <Select 
                                value={artisanProfile.specialty || 'none'} 
                                onValueChange={(value) => onArtisanProfileChange('specialty', value === 'none' ? null : value)}
                            >
                                <SelectTrigger className="mt-1">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="none" disabled>Sélectionnez une spécialité</SelectItem>
                                    {categories.map(cat => (
                                        <SelectItem key={cat.id} value={cat.name_fr}>
                                            {language === 'fr' ? cat.name_fr : cat.name_en}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        ) : (
                            <p className="mt-1 text-gray-900">{artisanProfile.specialty || 'Non spécifié'}</p>
                        )}
                    </div>

                    <div>
                        <Label htmlFor="bio">Description</Label>
                        {isEditing ? (
                            <Textarea
                                id="bio"
                                className="mt-1"
                                rows={4}
                                value={artisanProfile.bio || ''}
                                onChange={(e) => onArtisanProfileChange('bio', e.target.value)}
                                placeholder="Décrivez votre expérience et vos spécialités..."
                            />
                        ) : (
                            <p className="mt-1 text-gray-900">{artisanProfile.bio || 'Aucune description'}</p>
                        )}
                    </div>

                    <div>
                        <Label htmlFor="website">Site web (optionnel)</Label>
                        {isEditing ? (
                            <div className="relative mt-1">
                                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                <Input
                                    id="website"
                                    type="url"
                                    value={artisanProfile.website || ''}
                                    onChange={(e) => onArtisanProfileChange('website', e.target.value)}
                                    className="pl-10"
                                    placeholder="https://votre-site.com"
                                />
                            </div>
                        ) : (
                            <div className="mt-1">
                                {artisanProfile.website && user ? (
                                    <a 
                                        href={artisanProfile.website} 
                                        target="_blank" 
                                        rel="noopener noreferrer"
                                        className="text-blue-600 hover:underline flex items-center"
                                    >
                                        <Globe className="w-4 h-4 mr-1" />
                                        {artisanProfile.website}
                                    </a>
                                ) : artisanProfile.website && !user ? (
                                    <p className="text-gray-500">Connectez-vous pour voir le site</p>
                                ) : (
                                    <p className="text-gray-500">Non spécifié</p>
                                )}
                            </div>
                        )}
                    </div>

                    <div>
                        <Label htmlFor="hourlyRate">Tarif horaire (CAD)</Label>
                        {isEditing ? (
                            <Input
                                id="hourlyRate"
                                value={artisanProfile.hourly_rate || ''}
                                onChange={(e) => onArtisanProfileChange('hourly_rate', e.target.value)}
                                className="mt-1"
                                placeholder="Ex: 75-95"
                            />
                        ) : (
                            <p className="mt-1 text-gray-900">{artisanProfile.hourly_rate ? `${artisanProfile.hourly_rate}$/h` : 'Non spécifié'}</p>
                        )}
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
};

export default ArtisanInfoCard;