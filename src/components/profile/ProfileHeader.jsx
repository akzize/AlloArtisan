import React, { useRef } from 'react';
import { Camera, Mail, Phone, MapPin, Award, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/components/ui/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { supabase } from '@/lib/customSupabaseClient';

const ProfileHeader = ({ profile, artisanProfile, editControls, onAvatarChange, isUploading }) => {
    const { toast } = useToast();
    const { t } = useLanguage();
    const { user } = useAuth();
    const fileInputRef = useRef(null);

    const handleAvatarClick = () => {
        fileInputRef.current.click();
    };

    const handleFileChange = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        onAvatarChange(true); // Start loading state

        const fileExt = file.name.split('.').pop();
        const fileName = `${user.id}-${Date.now()}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
            .from('avatars')
            .upload(filePath, file);

        if (uploadError) {
            toast({ title: 'Erreur de téléversement', description: uploadError.message, variant: 'destructive' });
            onAvatarChange(false); // End loading state
            return;
        }

        const { data: { publicUrl } } = supabase.storage
            .from('avatars')
            .getPublicUrl(filePath);

        const { error: updateError } = await supabase
            .from('profiles')
            .update({ avatar_url: publicUrl })
            .eq('id', user.id);

        if (updateError) {
            toast({ title: 'Erreur de mise à jour', description: updateError.message, variant: 'destructive' });
        } else {
            toast({ title: 'Succès', description: 'Photo de profil mise à jour.' });
            // The parent component will refetch the profile, updating the UI.
        }
        onAvatarChange(false); // End loading state
    };
    
    return (
        <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
            <div className="relative">
                <Avatar className="w-32 h-32">
                    <AvatarImage src={profile.avatar_url} />
                    <AvatarFallback className="text-2xl">
                        {profile.first_name?.[0]}{profile.last_name?.[0]}
                    </AvatarFallback>
                </Avatar>
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    className="hidden"
                    accept="image/png, image/jpeg, image/gif"
                />
                <Button
                    size="sm"
                    className="absolute bottom-0 right-0 rounded-full w-10 h-10 p-0"
                    onClick={handleAvatarClick}
                    disabled={isUploading}
                >
                    {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Camera className="w-4 h-4" />}
                </Button>
            </div>

            <div className="flex-1 text-center md:text-left">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">
                            {profile.first_name} {profile.last_name}
                        </h1>
                        <div className="flex flex-wrap justify-center md:justify-start gap-2 mb-4">
                            <Badge variant="outline">
                                {profile.user_type === 'artisan' ? 'Artisan' : 'Client'}
                            </Badge>
                            {profile.is_verified && (
                                <Badge className="bg-green-100 text-green-800">
                                    Vérifié
                                </Badge>
                            )}
                            {profile.subscription === 'premium' && (
                                <Badge className="bg-purple-100 text-purple-800">
                                    Premium
                                </Badge>
                            )}
                        </div>
                    </div>
                    
                    {editControls}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                    <div className="flex items-center justify-center md:justify-start">
                        <Mail className="w-4 h-4 mr-2" />
                        {user?.email}
                    </div>
                    <div className="flex items-center justify-center md:justify-start">
                        <Phone className="w-4 h-4 mr-2" />
                        {profile.phone}
                    </div>
                    <div className="flex items-center justify-center md:justify-start">
                        <MapPin className="w-4 h-4 mr-2" />
                        {profile.city}
                    </div>
                    {profile.user_type === 'artisan' && artisanProfile?.specialty && (
                        <div className="flex items-center justify-center md:justify-start">
                            <Award className="w-4 h-4 mr-2" />
                            {artisanProfile.specialty}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProfileHeader;