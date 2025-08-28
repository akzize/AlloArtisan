
import React, { useState, useMemo } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Eye, EyeOff, Loader2, Mail, Lock, User as UserIcon, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { useToast } from '@/components/ui/use-toast';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const RegisterPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const { t } = useLanguage();
  const { signUp, signInWithGoogle } = useAuth();
  const { toast } = useToast();
  const [registrationSuccess, setRegistrationSuccess] = useState(false);

  const getValidationSchema = useMemo(() => {
    return z.object({
      fullName: z.string().min(3, { message: t('fullNameRequired') }),
      email: z.string().email({ message: t('invalidEmail') }),
      password: z.string().min(8, { message: t('passwordMinLength') }),
      userType: z.enum(['client', 'artisan'], { required_error: t('userTypeRequired') }),
      terms: z.literal(true, {
        errorMap: () => ({ message: t('termsRequired') }),
      }),
    });
  }, [t]);

  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(getValidationSchema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      userType: undefined,
      terms: false,
    },
  });

  const onSubmit = async (data) => {
    try {
      const { data: signUpData, error } = await signUp(data.email, data.password, {
        data: {
          full_name: data.fullName,
          user_type: data.userType,
        },
      });

      if (error) throw error;
      
      if (signUpData.user && signUpData.user.identities && signUpData.user.identities.length === 0) {
        toast({
            title: "L'utilisateur existe déjà",
            description: "Un utilisateur avec cet email existe déjà. Veuillez vous connecter.",
            variant: "destructive",
        });
        return;
      }
      
      setRegistrationSuccess(true);

    } catch (error) {
      toast({
        title: t('error'),
        description: error.message || t('signupError'),
        variant: 'destructive',
      });
    }
  };
  
  const handleGoogleSignIn = async () => {
    const { error } = await signInWithGoogle();
    if (error) {
      toast({
        title: t('error'),
        description: error.message || t('googleSignInError'),
        variant: 'destructive',
      });
    }
  };

  if (registrationSuccess) {
    return (
      <main className="min-h-full flex items-center justify-center p-6 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="w-full max-w-md text-center">
           <div className="bg-white shadow-xl rounded-2xl p-8">
            <h1 className="text-2xl font-bold text-slate-900">Vérifiez votre boîte mail !</h1>
            <p className="mt-2 text-slate-600">
              Nous avons envoyé un lien de confirmation à votre adresse e-mail.
              Veuillez cliquer sur ce lien pour activer votre compte.
            </p>
          </div>
        </div>
      </main>
    )
  }

  return (
    <>
      <Helmet>
        <title>{t('register')} — AlloArtisan</title>
        <meta name="description" content={t('registerMetaDescription')} />
      </Helmet>
      <main className="min-h-full flex items-center justify-center p-6 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="w-full max-w-md">
           <div className="bg-white shadow-xl rounded-2xl p-8">
            <div className="text-center mb-6">
                <Link to="/" className="inline-block">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <span className="text-white font-bold text-3xl">AA</span>
                    </div>
                </Link>
                <h1 className="text-2xl font-bold text-slate-900">{t('createAccount')}</h1>
                <p className="mt-1 text-sm text-slate-600">{t('joinPlatform')}</p>
            </div>
      
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <Label htmlFor="fullName" className="sr-only">{t('fullName')}</Label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Controller name="fullName" control={control} render={({ field }) => <Input id="fullName" placeholder={t('fullNamePlaceholder')} {...field} className="pl-10" />} />
                </div>
                {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
              </div>

              <div>
                <Label htmlFor="email" className="sr-only">{t('email')}</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Controller name="email" control={control} render={({ field }) => <Input id="email" type="email" placeholder={t('emailPlaceholder')} {...field} className="pl-10" />} />
                </div>
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
              </div>

              <div>
                <Label htmlFor="password" className="sr-only">{t('password')}</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Controller name="password" control={control} render={({ field }) => <Input id="password" type={showPassword ? 'text' : 'password'} placeholder={t('passwordPlaceholder')} {...field} className="pl-10 pr-10" />} />
                  <Button type="button" variant="ghost" size="sm" className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent" onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
              </div>
              
              <div>
                <Label htmlFor="userType" className="sr-only">{t('chooseUserType')}</Label>
                <Controller name="userType" control={control} render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger className="pl-10 relative">
                      <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <SelectValue placeholder={t('chooseUserType')} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="client">{t('client')}</SelectItem>
                      <SelectItem value="artisan">{t('artisan')}</SelectItem>
                    </SelectContent>
                  </Select>
                )} />
                {errors.userType && <p className="text-red-500 text-xs mt-1">{errors.userType.message}</p>}
              </div>

              <div className="flex items-start gap-3">
                <Controller name="terms" control={control} render={({ field }) => (
                  <Checkbox id="terms" checked={field.value} onCheckedChange={field.onChange} className="mt-0.5" />
                )} />
                <div>
                  <Label htmlFor="terms" className="text-sm text-slate-700 leading-normal">
                    {t('termsAccept')}{' '}
                    <Link to="/terms" className="underline" target="_blank">{t('terms')}</Link> et la{' '}
                    <Link to="/privacy" className="underline" target="_blank">{t('privacy')}</Link>.
                  </Label>
                  {errors.terms && <p className="text-red-500 text-xs mt-1">{errors.terms.message}</p>}
                </div>
              </div>

              <Button type="submit" className="w-full btn-gradient font-semibold" disabled={isSubmitting}>
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {t('createAccount')}
              </Button>
            </form>

            <div className="my-6 flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-200"></div>
              {/* <span className="text-xs text-slate-500">{t('or')}</span> */}
              <div className="h-px flex-1 bg-slate-200"></div>
            </div>
            {/* <Button variant="outline" className="w-full font-medium" onClick={handleGoogleSignIn}>
              <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 381.5 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 126 23.4 172.9 61.9l-76.3 64.5c-24.4-23.4-58.2-38.3-96.6-38.3-87.6 0-158.9 71.2-158.9 158.9s71.3 158.9 158.9 158.9c97.2 0 133.7-56.2 138.8-85.3H248v-85.3h236.1c2.3 12.7 3.9 26.9 3.9 41.4z"></path></svg>
              {t('continueWithGoogle')}
            </Button> */}

            <p className="mt-6 text-sm text-slate-600 text-center">
              {t('hasAccount')}{' '}
              <Link to="/login" className="text-blue-600 hover:text-blue-700 font-semibold underline">{t('login')}</Link>
            </p>
          </div>
          <p className="mt-6 text-center text-xs text-slate-500">
            © {new Date().getFullYear()} AlloArtisan. {t('footerRights')}
          </p>
        </div>
      </main>
    </>
  );
};

export default RegisterPage;