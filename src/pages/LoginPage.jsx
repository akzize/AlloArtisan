
import React, { useState, useMemo } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { useToast } from '@/components/ui/use-toast';
import { useNavigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import ForgotPassword from "@/components/ForgotPassword";


const LoginPage = ({ isModal = false }) => {
  const [showPassword, setShowPassword] = useState(false);
  const { t } = useLanguage();
  const { signIn, signInWithGoogle } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [showForgotPassword, setShowForgotPassword] = useState(false);

  const validationSchema = useMemo(() => {
    return z.object({
      email: z.string().email({ message: t('invalidEmail') }),
      password: z.string().min(1, { message: t('requiredField') }),
    });
  }, [t]);

  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(validationSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = async (data) => {
    try {
      const { error } = await signIn(data.email, data.password);
      if (error) {
        if (error.message === 'Email not confirmed') {
          toast({
            title: "Email non confirmé",
            description: "Veuillez vérifier votre boîte de réception et cliquer sur le lien de confirmation.",
            variant: "destructive",
          });
        } else {
            throw error;
        }
      } else {
        toast({ title: t('success'), description: t('loginSuccess') });
        // Redirection is handled by onAuthStateChange
      }
    } catch (error) {
      toast({
        title: t('error'),
        description: error.message || t('loginError'),
        variant: 'destructive',
      });
    }
  };

  const handleGoogleSignIn = async () => {
    const { error } = await signInWithGoogle();
    if (error) {
      toast({
        title: t('error'),
        description: error.message || 'Connexion Google indisponible.',
        variant: 'destructive',
      });
    }
  };

  const PageWrapper = isModal ? 'div' : 'main';

  const content = (
    <div className="bg-white shadow-xl rounded-2xl p-8">
      <div className="text-center mb-6">
        <Link to="/" className="inline-block">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-3xl">AA</span>
            </div>
        </Link>
        <h1 className="text-2xl font-bold text-slate-900">{t('login')}</h1>
        <p className="mt-1 text-sm text-slate-600">{t('welcomeBack')}</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
        <div>
          <Label htmlFor="email">{t('email')}</Label>
          <Controller name="email" control={control} render={({ field }) => <Input id="email" type="email" placeholder="ton@email.com" {...field} />} />
          {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <Label htmlFor="password">{t('password')}</Label>
          <div className="relative">
            <Controller name="password" control={control} render={({ field }) => <Input id="password" type={showPassword ? 'text' : 'password'} {...field} />} />
            <Button type="button" variant="ghost" size="sm" className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </Button>
          </div>
          {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
        </div>

        <Button type="submit" className="w-full btn-gradient" disabled={isSubmitting}>
          {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
          {t('login')}
        </Button>
      </form>
      
      <div className="my-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-slate-200"></div>
        {/* <span className="text-xs text-slate-500">ou</span> */}
        <div className="h-px flex-1 bg-slate-200"></div>
      </div>
        {/* <Button variant="outline" className="w-full" onClick={handleGoogleSignIn}>
          <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 381.5 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 126 23.4 172.9 61.9l-76.3 64.5c-24.4-23.4-58.2-38.3-96.6-38.3-87.6 0-158.9 71.2-158.9 158.9s71.3 158.9 158.9 158.9c97.2 0 133.7-56.2 138.8-85.3H248v-85.3h236.1c2.3 12.7 3.9 26.9 3.9 41.4z"></path></svg>
          Continuer avec Google
        </Button> */}
<p className="mt-2 text-sm text-slate-600 text-center">
  <button
    type="button"
    className="text-blue-600 underline"
    onClick={() => setShowForgotPassword(true)}
  >
    Forgot password?
  </button>
</p>

      <p className="mt-4 text-sm text-slate-600 text-center">
        {t('noAccount')}{' '}
        <Link to="/register" className="text-blue-600 underline">{t('register')}</Link>
      </p>
    </div>
  );

  return (
     <div className="max-w-md mx-auto mt-10">
      {showForgotPassword ? (
        <ForgotPassword setShowForgotPassword={setShowForgotPassword} />
      ) : (
    <>
      <Helmet>
        <title>Connexion — AlloArtisan</title>
        <meta name="description" content="Connectez-vous à votre compte AlloArtisan." />
      </Helmet>
      <PageWrapper className="min-h-full flex items-center justify-center p-6 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="w-full max-w-md">
          {content}
          {!isModal && (
            <p className="mt-6 text-center text-xs text-slate-500">
              © {new Date().getFullYear()} AlloArtisan. {t('footerRights')}
            </p>
          )}
        </div>
      </PageWrapper>
    </>
          )}
    </div>

  );
};

export default LoginPage;
