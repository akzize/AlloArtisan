
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Search, Star, Shield, MessageSquare, ArrowRight, Wrench, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '@/lib/customSupabaseClient';
import * as LucideIcons from 'lucide-react';

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState([]);
  const { t, language } = useLanguage();
  const navigate = useNavigate();

  const cities = ['Montréal', 'Québec', 'Laval', 'Longueuil', 'Gatineau', 'Sherbrooke'];

  useEffect(() => {
    const fetchCategories = async () => {
      const { data, error } = await supabase
        .from('artisan_categories')
        .select('*')
        .limit(6);
      
      if (error) {
        console.error('Error fetching categories:', error);
      } else {
        setCategories(data);
      }
    };
    fetchCategories();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const features = [
    { icon: Shield, title: t('feature1Title'), description: t('feature1Desc') },
    { icon: Search, title: t('feature2Title'), description: t('feature2Desc') },
    { icon: MessageSquare, title: t('feature3Title'), description: t('feature3Desc') }
  ];

  const testimonials = [
    { name: 'Marie Dubois', city: 'Montréal', rating: 5, comment: 'Service exceptionnel ! J\'ai trouvé un plombier certifié en quelques minutes pour mes travaux à Québec.', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face' },
    { name: 'Jean Tremblay', city: 'Québec', rating: 5, comment: 'Plateforme très intuitive. Les artisans du Québec sont vraiment qualifiés. Parfait pour un devis travaux rapide.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face' },
    { name: 'Sophie Martin', city: 'Laval', rating: 5, comment: 'Excellent pour ma rénovation résidentielle Québec. Je recommande vivement ce connecteur artisans Québec !', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' }
  ];

  const stats = [
    { number: '2,500+', label: 'Artisans du Québec' },
    { number: '15,000+', label: 'Projets de rénovation' },
    { number: '98%', label: 'Clients satisfaits' },
    { number: '24h', label: 'Dépannage maison rapide' }
  ];

  const getIcon = (iconName) => {
    const IconComponent = LucideIcons[iconName] || Wrench;
    return <IconComponent className="w-8 h-8 text-white" />;
  };

  const pageTitle = language === 'fr' ? 'Trouver un artisan au Québec - Devis Travaux & Rénovation | AlloArtisan' : 'Find a Contractor in Quebec - Quotes & Renovation | AlloArtisan';
  const pageDescription = language === 'fr' ? 'AlloArtisan, le connecteur N°1 pour trouver des artisans du Québec. Obtenez un devis pour vos travaux, rénovation résidentielle ou dépannage maison.' : 'AlloArtisan, the #1 connector to find contractors in Quebec. Get a quote for your work, residential renovation, or home repair.';
  const pageKeywords = language === 'fr' ? 'trouver un artisan Québec, devis travaux Québec, rénovation résidentielle Québec, artisans du Québec, dépannage maison Québec, services habitation Québec, professionnels rénovation Québec, connecteur artisans Québec' : 'find a contractor Quebec, work quote Quebec, residential renovation Quebec, Quebec contractors, home repair Quebec, housing services Quebec, renovation professionals Quebec, contractor connector Quebec';

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={pageKeywords} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://alloartisan.ca" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "AlloArtisan",
            "url": "https://alloartisan.ca",
            "description": t('heroSubtitle'),
            "potentialAction": {
              "@type": "SearchAction",
              "target": "https://alloartisan.ca/search?q={search_term_string}",
              "query-input": "required name=search_term_string"
            }
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />

        <main className="flex-grow">
          <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800 hero-pattern">
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
              <div className="text-center">
                <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-4xl md:text-6xl font-bold text-white mb-6 text-shadow">{t('heroTitle')}</motion.h1>
                <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto">{t('heroSubtitle')}</motion.p>
                <motion.form initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} onSubmit={handleSearch} className="max-w-2xl mx-auto flex flex-col sm:flex-row gap-4">
                  <div className="flex-1"><Input type="text" placeholder={t('heroSearchPlaceholder')} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="h-14 text-lg bg-white/95 border-0 shadow-lg" aria-label={t('heroSearchPlaceholder')} /></div>
                  <Button type="submit" size="lg" className="h-14 px-8 bg-white text-blue-600 hover:bg-gray-100 font-semibold"><Search className="w-5 h-5 mr-2" />{t('searchButton')}</Button>
                </motion.form>
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }} className="mt-8 flex flex-wrap justify-center gap-2">
                  {['Plombier Montréal', 'Électricien Québec', 'Rénovation Laval'].map((keyword, index) => (<Badge key={index} variant="secondary" className="bg-white/20 text-white border-white/30">{keyword}</Badge>))}
                </motion.div>
              </div>
            </div>
          </section>

          <section className="py-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map((stat, index) => (<motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.1 }} className="text-center"><div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">{stat.number}</div><div className="text-gray-600">{stat.label}</div></motion.div>))}
              </div>
            </div>
          </section>

          <section className="section-padding bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t('categoriesTitle')}</h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">Découvrez nos artisans spécialisés dans tous les domaines de la construction et rénovation</p>
              </motion.div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {categories.map((category, index) => (
                  <motion.div key={category.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.1 }}>
                    <Card className="card-hover cursor-pointer group" onClick={() => navigate(`/search?category=${encodeURIComponent(category.name_fr)}`)}>
                      <CardContent className="p-6 text-center">
                        <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">{getIcon(category.icon_name)}</div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{language === 'fr' ? category.name_fr : category.name_en}</h3>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
               <div className="text-center mt-12">
                <Button onClick={() => navigate('/categories')} variant="outline">
                  {t('allCategories')} <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </section>

          <section className="section-padding bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Trouver un artisan par ville</h2>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">Services d'habitation et professionnels de la rénovation dans votre région.</p>
              </motion.div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {cities.map((city, index) => (
                  <motion.div key={city} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.1 }}>
                    <Link to={`/artisans/${city.toLowerCase().replace('é', 'e')}`}>
                      <Card className="card-hover cursor-pointer group">
                        <CardContent className="p-6 text-center">
                          <MapPin className="w-8 h-8 text-blue-500 mx-auto mb-4 group-hover:text-purple-600 transition-colors" />
                          <h3 className="text-lg font-semibold text-gray-900">{city}</h3>
                        </CardContent>
                      </Card>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="section-padding bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center mb-12"><h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t('featuresTitle')}</h2></motion.div>
              <div className="grid md:grid-cols-3 gap-8">
                {features.map((feature, index) => (<motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.2 }}><Card className="h-full card-hover"><CardHeader className="text-center"><div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4"><feature.icon className="w-8 h-8 text-white" /></div><CardTitle className="text-xl">{feature.title}</CardTitle></CardHeader><CardContent><CardDescription className="text-center text-gray-600">{feature.description}</CardDescription></CardContent></Card></motion.div>))}
              </div>
            </div>
          </section>

          <section className="section-padding bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center mb-12"><h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Ce que disent nos clients</h2></motion.div>
              <div className="grid md:grid-cols-3 gap-8">
                {testimonials.map((testimonial, index) => (<motion.div key={index} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.2 }}><Card className="h-full"><CardContent className="p-6"><div className="flex items-center mb-4"><img  className="w-12 h-12 rounded-full mr-4 object-cover" alt={`Témoignage de ${testimonial.name} pour des travaux à ${testimonial.city}`} src={testimonial.avatar} /><img  alt="Smiling woman profile picture" class="w-12 h-12 rounded-full mr-4 object-cover" src="https://images.unsplash.com/photo-1649696541574-9e74c5cf34b5" /><div><h4 className="font-semibold">{testimonial.name}</h4><p className="text-sm text-gray-600">{testimonial.city}</p></div></div><div className="flex mb-3">{[...Array(testimonial.rating)].map((_, i) => (<Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />))}</div><p className="text-gray-700 italic">"{testimonial.comment}"</p></CardContent></Card></motion.div>))}
              </div>
            </div>
          </section>

          <section className="section-padding bg-gradient-to-r from-blue-600 to-purple-600">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{t('ctaTitle')}</h2>
                <p className="text-xl text-blue-100 mb-8">{t('ctaSubtitle')}</p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 font-semibold" onClick={() => navigate('/search')}>{t('getStarted')}<ArrowRight className="w-5 h-5 ml-2" /></Button>
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600" onClick={() => navigate('/about')}>En savoir plus</Button>
                </div>
              </motion.div>
            </div>
          </section>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default HomePage;
