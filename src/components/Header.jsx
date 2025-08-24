
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Globe, User, LogOut, Settings, MessageSquare, Home, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { useToast } from '@/components/ui/use-toast';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, changeLanguage, t } = useLanguage();
  const { user, signOut, profile } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await signOut();
    toast({
      title: t('success'),
      description: t('logoutSuccess'),
    });
    navigate('/');
  };

  const handleNavClick = (path) => {
    if (!user && (path === '/dashboard' || path === '/messages' || path === '/profile')) {
      toast({
        title: t('error'),
        description: t('mustBeLoggedIn'),
        variant: 'destructive',
      });
      navigate('/login');
      return;
    }
    navigate(path);
    setIsMenuOpen(false);
  };
  
  const handleAuthRedirect = (page) => {
      navigate(`/${page}`);
      setIsMenuOpen(false);
  }

  const userFirstName = profile?.first_name;
  const userLastName = profile?.last_name;
  const userAvatarUrl = profile?.avatar_url;

  const isHomePage = location.pathname === '/';

  return (
    <>
      <header className="bg-white/95 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">AA</span>
              </div>
              <span className="text-xl font-bold gradient-text">AlloArtisan</span>
            </Link>

            <nav className="hidden md:flex items-center space-x-6">
              {!isHomePage && (
                <>
                  <Button variant="ghost" size="sm" onClick={() => navigate(-1)} aria-label={t('previousPage')}>
                    <ArrowLeft className="w-4 h-4 mr-1" /> {t('previous')}
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => navigate('/')} aria-label={t('home')}>
                    <Home className="w-4 h-4 mr-1" /> {t('home')}
                  </Button>
                </>
              )}
              <Button variant="link" onClick={() => handleNavClick('/search')}>
                {t('search')}
              </Button>
              {user && (
                <>
                  <Button variant="link" onClick={() => handleNavClick('/dashboard')}>
                    {t('dashboard')}
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => handleNavClick('/messages')} className="relative" aria-label={t('messages')}>
                    <MessageSquare className="w-5 h-5" />
                  </Button>
                </>
              )}
            </nav>

            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => changeLanguage(language === 'fr' ? 'en' : 'fr')}
                aria-label={t('changeLanguage')}
              >
                <Globe className="w-5 h-5" />
              </Button>

              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={userAvatarUrl} alt={t('userAvatar')} />
                        <AvatarFallback>
                          {userFirstName?.[0]}{userLastName?.[0]}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{userFirstName} {userLastName}</p>
                        <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => handleNavClick('/profile')}>
                      <User className="mr-2 h-4 w-4" />
                      <span>{t('profile')}</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => handleNavClick('/dashboard')}>
                      <Settings className="mr-2 h-4 w-4" />
                      <span>{t('dashboard')}</span>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="text-red-600 focus:text-red-600 focus:bg-red-50">
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>{t('logout')}</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div className="hidden md:flex items-center space-x-2">
                    <Button onClick={() => navigate('/login')} variant="ghost">
                        {t('login')}
                    </Button>
                    <Button onClick={() => navigate('/register')} className="btn-gradient">
                        {t('register')}
                    </Button>
                </div>
              )}

              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label={t('openMenu')}
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-gray-200 py-4"
          >
            <nav className="flex flex-col space-y-2 px-4">
              {!isHomePage && (
                <>
                  <Button variant="ghost" onClick={() => { navigate(-1); setIsMenuOpen(false); }} className="justify-start">
                    <ArrowLeft className="w-4 h-4 mr-2" /> {t('previous')}
                  </Button>
                  <Button variant="ghost" onClick={() => { navigate('/'); setIsMenuOpen(false); }} className="justify-start">
                    <Home className="w-4 h-4 mr-2" /> {t('home')}
                  </Button>
                  <hr className="my-2" />
                </>
              )}
              <Button variant="ghost" onClick={() => handleNavClick('/')} className="justify-start">{t('home')}</Button>
              <Button variant="ghost" onClick={() => handleNavClick('/search')} className="justify-start">{t('search')}</Button>
              {user ? (
                <>
                  <Button variant="ghost" onClick={() => handleNavClick('/dashboard')} className="justify-start">{t('dashboard')}</Button>
                  <Button variant="ghost" onClick={() => handleNavClick('/messages')} className="justify-start">{t('messages')}</Button>
                  <Button variant="ghost" onClick={() => handleNavClick('/profile')} className="justify-start">{t('profile')}</Button>
                  <Button variant="ghost" onClick={handleLogout} className="justify-start text-red-600">{t('logout')}</Button>
                </>
              ) : (
                 <div className="flex flex-col space-y-2 mt-4">
                    <Button onClick={() => handleAuthRedirect('login')} className="btn-gradient w-full">
                        {t('login')}
                    </Button>
                    <Button onClick={() => handleAuthRedirect('register')} variant="outline" className="w-full">
                        {t('register')}
                    </Button>
                 </div>
              )}
            </nav>
          </motion.div>
        )}
      </header>
    </>
  );
};

export default Header;
