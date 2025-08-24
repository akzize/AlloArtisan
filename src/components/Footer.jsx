import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Globe, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/components/ui/use-toast';

const Footer = () => {
  const { t, language, changeLanguage } = useLanguage();
  const { toast } = useToast();

  const handleSocialClick = (e) => {
    e.preventDefault();
    toast({
      title: t('notImplemented'),
    });
  };

  const cities = ['Montréal', 'Québec', 'Laval', 'Longueuil', 'Gatineau', 'Sherbrooke'];

  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">AA</span>
              </div>
              <span className="text-xl font-bold">AlloArtisan</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              {t('footerSlogan')}
            </p>
            <div className="flex space-x-4">
              <a href="#" onClick={handleSocialClick} className="text-gray-400 hover:text-white transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" onClick={handleSocialClick} className="text-gray-400 hover:text-white transition-colors" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" onClick={handleSocialClick} className="text-gray-400 hover:text-white transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" onClick={handleSocialClick} className="text-gray-400 hover:text-white transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">{t('footerQuickLinks')}</span>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-300 hover:text-white transition-colors">{t('footerAbout')}</Link></li>
              <li><Link to="/faq" className="text-gray-300 hover:text-white transition-colors">{t('footerFAQ')}</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-white transition-colors">{t('footerContact')}</Link></li>
              <li><Link to="/search" className="text-gray-300 hover:text-white transition-colors">{t('search')}</Link></li>
              <li><Link to="/subscription" className="text-gray-300 hover:text-white transition-colors">{t('subscription')}</Link></li>
            </ul>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">Artisans par ville</span>
            <ul className="space-y-2">
              {cities.map(city => (
                <li key={city}>
                  <Link to={`/artisans/${city.toLowerCase().replace('é', 'e')}`} className="text-gray-300 hover:text-white transition-colors">
                    Artisans {city}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="text-lg font-semibold mb-4 block">{t('footerLegal')}</span>
            <ul className="space-y-2">
              <li><Link to="/terms" className="text-gray-300 hover:text-white transition-colors">{t('footerTerms')}</Link></li>
              <li><Link to="/privacy" className="text-gray-300 hover:text-white transition-colors">{t('footerPrivacy')}</Link></li>
            </ul>
             <span className="text-lg font-semibold mb-4 mt-6 block">{t('language')}</span>
             <div className="relative">
                <Globe className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <select 
                  value={language}
                  onChange={(e) => changeLanguage(e.target.value)}
                  className="bg-gray-800 text-white border border-gray-700 rounded-md w-full pl-10 pr-4 py-2 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                  aria-label={t('languageSelector')}
                >
                  <option value="fr">Français</option>
                  <option value="en">English</option>
                </select>
             </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <div className="flex items-center justify-center gap-2 text-green-400 mb-4">
            <ShieldCheck className="w-5 h-5" />
            <span className="text-sm font-medium">Site Sécurisé</span>
          </div>
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} AlloArtisan – {t('footerRights')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;