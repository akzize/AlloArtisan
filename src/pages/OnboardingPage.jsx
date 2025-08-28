
import React, { useState, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowLeft, CheckCircle, User, Briefcase, Shield, Upload, FileText, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { useToast } from '@/components/ui/use-toast';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/customSupabaseClient';
import { Textarea } from '@/components/ui/textarea';

const OnboardingPage = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [categories, setCategories] = useState([]);
  const [profileData, setProfileData] = useState({
    bio: '',
    specialty: 'none',
    experience: 'none',
    certifications: '',
    website: '',
    hourlyRate: '',
    availability: 'none'
  });
  const [identityFile, setIdentityFile] = useState(null);
  const [licenseFile, setLicenseFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  const { t, language } = useLanguage();
  const { user, loading: authLoading } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const userType = user?.user_metadata.user_type;

  const steps = userType === 'artisan' ? [
    { title: 'Bienvenue sur AlloArtisan !', description: 'Complétez votre profil pour commencer', icon: User },
    { title: 'Informations professionnelles', description: 'Parlez-nous de votre expertise', icon: Briefcase },
    { title: 'Vérification du profil', description: 'Gage de confiance pour vos clients', icon: Shield },
    { title: 'Finalisation', description: 'Votre profil est prêt !', icon: CheckCircle }
  ] : [
    { title: 'Bienvenue sur AlloArtisan !', description: 'Complétez votre profil pour commencer', icon: User },
    { title: 'Finalisation', description: 'Votre profil est prêt !', icon: CheckCircle }
  ];

  const fetchInitialData = useCallback(async () => {
    if (!user) return;
    const { data, error } = await supabase
      .from('artisans')
      .select('*')
      .eq('id', user.id)
      .single();
    
    if (data) {
      setProfileData({
        bio: data.bio || '',
        specialty: data.specialty || 'none',
        experience: data.experience || 'none',
        certifications: data.certifications || '',
        website: data.website || '',
        hourlyRate: data.hourly_rate || '',
        availability: data.availability || 'none',
      });
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      fetchInitialData();
    }
  }, [user, fetchInitialData]);

  useEffect(() => {
    const fetchCategories = async () => {
      if (userType === 'artisan') {
        const { data, error } = await supabase.from('artisan_categories').select('*').order('name_fr', { ascending: true });
        if (error) {
          toast({ title: t('error'), description: 'Impossible de charger les spécialités.', variant: 'destructive' });
        } else {
          setCategories(data);
        }
      }
    };
    fetchCategories();
  }, [userType, toast]);

  const handleFileChange = (e, setFile) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast({ title: t('error'), description: 'Le fichier est trop volumineux (max 5MB).', variant: 'destructive' });
        return;
      }
      const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
      if (!allowedTypes.includes(file.type)) {
        toast({ title: t('error'), description: 'Format de fichier non supporté (JPG, PNG, PDF).', variant: 'destructive' });
        return;
      }
      setFile(file);
    }
  };

  const uploadFile = async (file, path) => {
    const { error } = await supabase.storage
      .from('verification_documents')
      .upload(path, file, {
        cacheControl: '3600',
        upsert: true,
        onUploadProgress: (progress) => {
          setUploadProgress((progress.loaded / progress.total) * 100);
        }
      });
    if (error) throw error;
  };

  const handleNext = async () => {
    if (currentStep === 2 && userType === 'artisan') {
      if (!identityFile) {
        toast({ title: t('error'), description: 'Veuillez téléverser votre pièce d\'identité.', variant: 'destructive' });
        return;
      }
      setIsUploading(true);
      try {
        const identityPath = `${user.id}/identity_${identityFile.name}`;
        console.log('Uploading identity document to:', identityPath);
        await uploadFile(identityFile, identityPath);
        
        let licensePath = null;
        if (licenseFile) {
          licensePath = `${user.id}/license_${licenseFile.name}`;
          await uploadFile(licenseFile, licensePath);
        }
        
        await supabase.from('profiles').update({
          identity_document_url: identityPath,
          license_document_url: licensePath,
          verification_status: 'pending'
        }).eq('id', user.id);

        toast({ title: t('success'), description: 'Documents téléversés avec succès.' });
        setCurrentStep(currentStep + 1);
      } catch (error) {
        toast({ title: t('error'), description: `Erreur de téléversement: ${error.message}`, variant: 'destructive' });
      } finally {
        setIsUploading(false);
        setUploadProgress(0);
      }
      return;
    }
    
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      await handleComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) setCurrentStep(currentStep -1);
  };

  const handleComplete = async () => {
    if (!user) return;
    
    const { error: artisanError } = await supabase
      .from('artisans')
      .upsert({
        id: user.id,
        specialty: profileData.specialty === 'none' ? null : profileData.specialty,
        bio: profileData.bio,
        experience: profileData.experience === 'none' ? null : profileData.experience,
        certifications: profileData.certifications,
        website: profileData.website,
        hourly_rate: profileData.hourlyRate,
        availability: profileData.availability === 'none' ? null : profileData.availability,
      });

    if (artisanError) {
      toast({ title: 'Erreur artisan', description: artisanError.message, variant: 'destructive' });
      return;
    }

    await supabase.from('profiles').update({ onboarding_completed: true }).eq('id', user.id);
    toast({ title: 'Profil complété !', description: 'Votre profil a été mis à jour avec succès.' });
    navigate('/dashboard');
  };

  const handleInputChange = (field, value) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  if (authLoading) {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-12 h-12 animate-spin text-blue-600" /></div>;
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6 w-full">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Bonjour {user?.user_metadata.first_name} !</h2>
              <p className="text-gray-600 mb-6">{userType === 'artisan' ? 'Créons ensemble votre profil professionnel pour attirer plus de clients.' : 'Personnalisez votre profil pour une meilleure expérience sur AlloArtisan.'}</p>
            </div>
            <div>
              <Label htmlFor="bio">Présentez-vous en quelques mots</Label>
              <Textarea id="bio" className="w-full mt-2" rows={4} placeholder="Parlez de votre expérience, vos spécialités, ce qui vous distingue..." value={profileData.bio} onChange={(e) => handleInputChange('bio', e.target.value)} />
            </div>
          </div>
        );
      case 1:
        return (
          <div className="space-y-4 w-full">
            <div>
              <Label htmlFor="specialty">Spécialité principale</Label>
              <Select value={profileData.specialty} onValueChange={(value) => handleInputChange('specialty', value)}><SelectTrigger className="mt-2"><SelectValue placeholder="Choisissez votre spécialité" /></SelectTrigger><SelectContent><SelectItem value="none" disabled>Choisissez votre spécialité</SelectItem>{categories.map(cat => (<SelectItem key={cat.id} value={cat.name_fr}>{language === 'fr' ? cat.name_fr : cat.name_en}</SelectItem>))}</SelectContent></Select>
            </div>
            <div>
              <Label htmlFor="experience">Années d'expérience</Label>
              <Select value={profileData.experience} onValueChange={(value) => handleInputChange('experience', value)}><SelectTrigger className="mt-2"><SelectValue placeholder="Sélectionnez votre expérience" /></SelectTrigger><SelectContent><SelectItem value="none" disabled>Sélectionnez votre expérience</SelectItem><SelectItem value="1-2">1-2 ans</SelectItem><SelectItem value="3-5">3-5 ans</SelectItem><SelectItem value="6-10">6-10 ans</SelectItem><SelectItem value="10+">Plus de 10 ans</SelectItem></SelectContent></Select>
            </div>
            <div>
              <Label htmlFor="certifications">Certifications et qualifications</Label>
              <Input id="certifications" className="mt-2" placeholder="Ex: RBQ, CCQ..." value={profileData.certifications} onChange={(e) => handleInputChange('certifications', e.target.value)} />
            </div>
          </div>
        );
      case 2:
        return (
          <div className="text-center space-y-6 w-full">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto"><Shield className="w-10 h-10 text-blue-600" /></div>
            <h2 className="text-2xl font-bold text-gray-900">Vérifiez votre identité</h2>
            <p className="text-gray-600 max-w-md mx-auto">Pour assurer la confiance, téléversez une pièce d'identité (permis, passeport) et votre licence professionnelle (optionnel).</p>
            <div className="space-y-4 text-left">
              <div>
                <Label htmlFor="identity-doc">{t('identityDocument')} (JPG, PNG, PDF - max 5MB)</Label>
                <Input id="identity-doc" type="file" onChange={(e) => handleFileChange(e, setIdentityFile)} accept=".jpg,.jpeg,.png,.pdf" className="mt-2" />
                {identityFile && <div className="flex items-center mt-2 text-sm text-green-600"><FileText className="w-4 h-4 mr-2" />{identityFile.name}</div>}
              </div>
              <div>
                <Label htmlFor="license-doc">{t('professionalLicense')} (JPG, PNG, PDF - max 5MB)</Label>
                <Input id="license-doc" type="file" onChange={(e) => handleFileChange(e, setLicenseFile)} accept=".jpg,.jpeg,.png,.pdf" className="mt-2" />
                {licenseFile && <div className="flex items-center mt-2 text-sm text-green-600"><FileText className="w-4 h-4 mr-2" />{licenseFile.name}</div>}
              </div>
            </div>
            {isUploading && <Progress value={uploadProgress} className="w-full mt-4" />}
          </div>
        );
      case 3:
        return (
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto"><CheckCircle className="w-10 h-10 text-green-600" /></div>
            <h2 className="text-2xl font-bold text-gray-900">Félicitations !</h2>
            <p className="text-gray-600">Votre profil professionnel est maintenant configuré. Vous pouvez commencer à recevoir des demandes de clients.</p>
          </div>
        );
      default:
        return userType === 'client' ? (
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto"><CheckCircle className="w-10 h-10 text-green-600" /></div>
            <h2 className="text-2xl font-bold text-gray-900">Félicitations !</h2>
            <p className="text-gray-600">Votre profil est configuré. Vous pouvez maintenant rechercher et contacter des artisans.</p>
          </div>
        ) : null;
    }
  };

  return (
    <>
      <Helmet>
        <title>Configuration du profil | AlloArtisan</title>
        <meta name="description" content="Complétez votre profil AlloArtisan pour une expérience optimale" />
      </Helmet>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              {steps.map((step, index) => (
                <React.Fragment key={index}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${index <= currentStep ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-400'}`}><step.icon className="w-5 h-5" /></div>
                  {index < steps.length - 1 && <div className={`flex-1 h-1 mx-2 transition-colors ${index < currentStep ? 'bg-blue-600' : 'bg-gray-200'}`} />}
                </React.Fragment>
              ))}
            </div>
            <div className="text-center">
              <h1 className="text-lg font-semibold text-gray-900">{steps[currentStep].title}</h1>
              <p className="text-gray-600">{steps[currentStep].description}</p>
            </div>
          </div>
          <motion.div key={currentStep} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
            <Card><CardContent className="p-8 min-h-[350px] flex items-center justify-center">{renderStepContent()}</CardContent></Card>
          </motion.div>
          <div className="flex justify-between mt-8">
            <Button variant="outline" onClick={handlePrevious} disabled={currentStep === 0}><ArrowLeft className="w-4 h-4 mr-2" />Précédent</Button>
            <Button onClick={handleNext} className="btn-gradient" disabled={isUploading}>
              {isUploading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
              {currentStep === steps.length - 1 ? 'Terminer' : 'Suivant'}
              {!isUploading && <ArrowRight className="w-4 h-4 ml-2" />}
            </Button>
          </div>
          {currentStep < steps.length - 1 && <div className="text-center mt-4"><Button variant="link" onClick={handleComplete} className="text-gray-500">Passer cette étape</Button></div>}
        </div>
      </div>
    </>
  );
};

export default OnboardingPage;
