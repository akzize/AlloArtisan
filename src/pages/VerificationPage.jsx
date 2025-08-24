
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Upload, FileText, CheckCircle, AlertTriangle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { useToast } from '@/components/ui/use-toast';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/lib/customSupabaseClient';

const VerificationPage = () => {
  const { t } = useLanguage();
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();

  const [identityFile, setIdentityFile] = useState(null);
  const [licenseFile, setLicenseFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = (e, setFile) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast({ title: t('error'), description: 'Le fichier est trop volumineux (max 5MB).', variant: 'destructive' });
        return;
      }
      setFile(file);
    }
  };

  const uploadFile = async (file, path) => {
    const { data, error } = await supabase.storage
      .from('verification_documents')
      .upload(path, file, {
        cacheControl: '3600',
        upsert: true,
      });
    if (error) throw error;
    return data;
  };
  
  const getPublicUrl = (path) => {
    const { data } = supabase.storage
      .from('verification_documents')
      .getPublicUrl(path);
    return data.publicUrl;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!identityFile) {
      toast({ title: t('error'), description: "La pièce d'identité est obligatoire.", variant: 'destructive' });
      return;
    }
    setIsUploading(true);
    
    try {
      const updates = {};
      const identityPath = `public/${user.id}-identity-${identityFile.name}`;
      await uploadFile(identityFile, identityPath);
      updates.identity_document_url = getPublicUrl(identityPath);

      if (licenseFile) {
        const licensePath = `public/${user.id}-license-${licenseFile.name}`;
        await uploadFile(licenseFile, licensePath);
        updates.license_document_url = getPublicUrl(licensePath);
      }
      
      updates.verification_status = 'pending_verification';

      const { error: profileError } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', user.id);
      
      if (profileError) throw profileError;

      toast({ title: t('success'), description: 'Vos documents ont été soumis pour vérification.' });
      navigate('/dashboard');

    } catch (error) {
      toast({ title: t('fileUploadError'), description: error.message, variant: 'destructive' });
    } finally {
      setIsUploading(false);
    }
  };
  
  const FileInput = ({ file, onChange, label, id }) => (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium text-gray-700">{label}</label>
      <div className="flex items-center space-x-4 p-3 border-2 border-dashed rounded-lg">
        <Upload className="w-6 h-6 text-gray-500" />
        <div className="flex-1">
          {file ? (
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-800">{file.name}</span>
              <FileText className="w-5 h-5 text-blue-600" />
            </div>
          ) : (
            <span className="text-sm text-gray-500">Aucun fichier sélectionné</span>
          )}
        </div>
        <Button asChild variant="outline" size="sm">
          <label htmlFor={id} className="cursor-pointer">
            Choisir
            <input type="file" id={id} onChange={onChange} className="sr-only" accept=".pdf,.jpg,.jpeg,.png" />
          </label>
        </Button>
      </div>
    </div>
  );

  return (
    <>
      <Helmet>
        <title>{t('verification')} | AlloArtisan</title>
        <meta name="description" content="Vérifiez votre profil artisan sur AlloArtisan" />
      </Helmet>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="w-full max-w-lg shadow-2xl">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-center">{t('verification')}</CardTitle>
              <CardDescription className="text-center">
                Pour garantir la sécurité de la plateforme, veuillez fournir les documents suivants.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg">
                    <div className="flex">
                        <div className="flex-shrink-0">
                        <AlertTriangle className="h-5 w-5 text-yellow-400" aria-hidden="true" />
                        </div>
                        <div className="ml-3">
                        <p className="text-sm text-yellow-700">
                            Vos documents sont stockés de manière sécurisée et ne sont visibles que par notre équipe de modération.
                        </p>
                        </div>
                    </div>
                </div>

                <FileInput 
                  file={identityFile}
                  onChange={(e) => handleFileChange(e, setIdentityFile)}
                  label={t('identityDocument')}
                  id="identity-file"
                />
                
                <FileInput 
                  file={licenseFile}
                  onChange={(e) => handleFileChange(e, setLicenseFile)}
                  label={t('professionalLicense')}
                  id="license-file"
                />

                <Button type="submit" className="w-full btn-gradient" disabled={isUploading}>
                  {isUploading ? t('loading') : "Soumettre pour vérification"}
                  {!isUploading && <ArrowRight className="w-4 h-4 ml-2" />}
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </>
  );
};

export default VerificationPage;
