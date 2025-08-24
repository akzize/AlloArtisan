import React, { useState, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Edit, Save, X, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ProfileHeader from '@/components/profile/ProfileHeader';
import PersonalInfoCard from '@/components/profile/PersonalInfoCard';
import ArtisanInfoCard from '@/components/profile/ArtisanInfoCard';
import AccountSettingsCard from '@/components/profile/AccountSettingsCard';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/lib/customSupabaseClient';

const ProfilePage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState(null);
  const [artisanProfile, setArtisanProfile] = useState(null);
  const [originalProfile, setOriginalProfile] = useState(null);
  const [originalArtisanProfile, setOriginalArtisanProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [categories, setCategories] = useState([]);
  
  const { t } = useLanguage();
  const { user, refreshProfile } = useAuth();
  const { toast } = useToast();

  const fetchProfileData = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    
    const { data: profileData, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (profileError) {
      toast({ title: 'Erreur', description: 'Impossible de charger le profil.', variant: 'destructive' });
    } else {
      setProfile(profileData);
      setOriginalProfile(profileData);
    }

    if (profileData?.user_type === 'artisan') {
      const { data: artisanData, error: artisanError } = await supabase
        .from('artisans')
        .select('*')
        .eq('id', user.id)
        .single();
      
      if (artisanData) {
        setArtisanProfile(artisanData);
        setOriginalArtisanProfile(artisanData);
      } else if (artisanError && artisanError.code !== 'PGRST116') {
         toast({ title: 'Erreur', description: 'Impossible de charger le profil artisan.', variant: 'destructive' });
      }

      const { data: categoriesData, error: categoriesError } = await supabase.from('artisan_categories').select('*').order('name_fr', { ascending: true });
      if (categoriesError) {
        toast({ title: 'Erreur', description: 'Impossible de charger les spécialités.', variant: 'destructive' });
      } else {
        setCategories(categoriesData);
      }
    }
    setLoading(false);
  }, [user, toast]);

  useEffect(() => {
    fetchProfileData();
  }, [fetchProfileData]);

  const handleEdit = () => setIsEditing(true);

  const handleSave = async () => {
    if (!user) return;

    const { error: profileError } = await supabase
      .from('profiles')
      .update({
        first_name: profile.first_name,
        last_name: profile.last_name,
        phone: profile.phone,
        city: profile.city,
      })
      .eq('id', user.id);

    if (profileError) {
      toast({ title: 'Erreur', description: 'Impossible de mettre à jour le profil.', variant: 'destructive' });
      return;
    }

    if (profile.user_type === 'artisan' && artisanProfile) {
      const { error: artisanError } = await supabase
        .from('artisans')
        .upsert({
          id: user.id,
          specialty: artisanProfile.specialty,
          bio: artisanProfile.bio,
          website: artisanProfile.website,
          hourly_rate: artisanProfile.hourly_rate,
        });
      
      if (artisanError) {
        toast({ title: 'Erreur', description: 'Impossible de mettre à jour le profil artisan.', variant: 'destructive' });
        return;
      }
    }

    setOriginalProfile(profile);
    setOriginalArtisanProfile(artisanProfile);
    setIsEditing(false);
    toast({
      title: t('success'),
      description: 'Profil mis à jour avec succès',
    });
    refreshProfile();
  };

  const handleCancel = () => {
    setProfile(originalProfile);
    setArtisanProfile(originalArtisanProfile);
    setIsEditing(false);
  };

  const handleProfileChange = (field, value) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleArtisanProfileChange = (field, value) => {
    setArtisanProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleAvatarChange = async (isUploading) => {
    setIsUploading(isUploading);
    if (!isUploading) {
      await fetchProfileData(); // Refetch profile to get new avatar_url
      await refreshProfile(); // Refresh context profile
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-screen"><Loader2 className="w-8 h-8 animate-spin" /></div>;
  }

  if (!profile) {
    return <div className="flex justify-center items-center h-screen">Profil non trouvé.</div>;
  }

  const editButtons = (
    <div className="flex gap-4">
      <Button variant="outline" onClick={handleCancel}>
        <X className="w-4 h-4 mr-2" />
        {t('cancel')}
      </Button>
      <Button onClick={handleSave} className="btn-gradient">
        <Save className="w-4 h-4 mr-2" />
        {t('save')}
      </Button>
    </div>
  );

  const startEditingButton = (
    <Button onClick={handleEdit} className="btn-gradient">
      <Edit className="w-4 h-4 mr-2" />
      Modifier le profil
    </Button>
  );

  return (
    <>
      <Helmet>
        <title>Mon profil | AlloArtisan</title>
        <meta name="description" content="Gérez votre profil AlloArtisan - Informations personnelles, spécialités et paramètres" />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <Header />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card className="mb-8">
              <CardContent className="p-8">
                <ProfileHeader
                  profile={profile}
                  artisanProfile={artisanProfile}
                  editControls={isEditing ? editButtons : startEditingButton}
                  onAvatarChange={handleAvatarChange}
                  isUploading={isUploading}
                />
              </CardContent>
            </Card>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <PersonalInfoCard 
              isEditing={isEditing}
              profile={profile} 
              onProfileChange={handleProfileChange}
            />

            {profile.user_type === 'artisan' && (
              <ArtisanInfoCard 
                isEditing={isEditing}
                artisanProfile={artisanProfile}
                onArtisanProfileChange={handleArtisanProfileChange}
                categories={categories}
              />
            )}
            
            <AccountSettingsCard 
              profile={profile}
              className={profile.user_type === 'artisan' ? 'lg:col-span-2' : ''}
            />
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default ProfilePage;