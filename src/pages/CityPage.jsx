
import React, { useState, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { MapPin, Search, Star, Wrench, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/lib/customSupabaseClient';
import VerificationBadge from '@/components/VerificationBadge';
import * as LucideIcons from 'lucide-react';

const CityPage = () => {
  const { city: citySlug } = useParams();
  const [artisans, setArtisans] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const navigate = useNavigate();

  const cityName = citySlug.charAt(0).toUpperCase() + citySlug.slice(1).replace('-', ' ');

  const fetchCityData = useCallback(async () => {
    setLoading(true);
    
    // Fetch artisans in the city
    const { data: artisanData, error: artisanError } = await supabase
      .from('profiles')
      .select('id, first_name, last_name, city, avatar_url, verification_status, artisans!inner(bio, specialty)')
      .eq('user_type', 'artisan')
      .eq('city', cityName)
      .limit(6);

    if (artisanError) {
      toast({ title: t('error'), description: `Impossible de charger les artisans pour ${cityName}.`, variant: 'destructive' });
    } else {
      const mappedData = artisanData.map(profile => ({
        ...profile,
        ...profile.artisans,
        rating: 4.5 + Math.random() * 0.5,
        reviewCount: Math.floor(Math.random() * 200),
      }));
      setArtisans(mappedData);
    }

    // Fetch popular categories
    const { data: categoryData, error: categoryError } = await supabase
      .from('artisan_categories')
      .select('*')
      .limit(6);

    if (categoryError) {
      toast({ title: t('error'), description: "Impossible de charger les catégories.", variant: 'destructive' });
    } else {
      setCategories(categoryData);
    }

    setLoading(false);
  }, [cityName, t, toast]);

  useEffect(() => {
    fetchCityData();
  }, [fetchCityData]);

  const getIcon = (iconName) => {
    const IconComponent = LucideIcons[iconName] || Wrench;
    return <IconComponent className="w-8 h-8 text-white" />;
  };

  const pageTitle = `Artisans à ${cityName} - Travaux & Rénovation | AlloArtisan`;
  const pageDescription = `Trouvez les meilleurs artisans à ${cityName} pour vos travaux de rénovation, dépannage maison et services d'habitation. Obtenez un devis rapide.`;
  const pageKeywords = `artisan ${cityName}, travaux ${cityName}, rénovation ${cityName}, dépannage maison ${cityName}, professionnels rénovation ${cityName}, devis travaux ${cityName}`;

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={pageKeywords} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
      </Helmet>

      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <main className="flex-grow">
          <section className="bg-white py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="text-center mb-12"
              >
                <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
                  Artisans à {cityName}
                </h1>
                <p className="mt-4 text-xl text-gray-500 max-w-3xl mx-auto">
                  Découvrez les professionnels de la rénovation et du dépannage près de chez vous.
                </p>
                <Button onClick={() => navigate(`/search?city=${cityName}`)} className="mt-8">
                  <Search className="w-4 h-4 mr-2" />
                  Voir tous les artisans à {cityName}
                </Button>
              </motion.div>
            </div>
          </section>

          {loading ? (
            <div className="flex justify-center items-center py-12">
              <Loader2 className="w-12 h-12 animate-spin text-blue-600" />
            </div>
          ) : (
            <>
              <section className="section-padding bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                    Professionnels populaires à {cityName}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {artisans.map((artisan, index) => (
                      <motion.div
                        key={artisan.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                      >
                        <Card className="card-hover h-full flex flex-col">
                          <CardContent className="p-6 flex-grow">
                            <div className="flex items-start space-x-4">
                              <img src={artisan.avatar_url || `https://api.dicebear.com/6x/initials/svg?seed=${artisan.first_name} ${artisan.last_name}`} alt={`Profil de ${artisan.first_name}, artisan à ${cityName}`} className="w-16 h-16 rounded-full object-cover" />
                              <div className="flex-1">
                                <h3 className="text-lg font-semibold text-gray-900">{artisan.first_name} {artisan.last_name}</h3>
                                <p className="text-sm text-blue-600 font-medium">{artisan.specialty}</p>
                                <div className="flex items-center mt-1">
                                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 mr-1" />
                                  <span className="text-sm text-gray-600">{artisan.rating.toFixed(1)} ({artisan.reviewCount} avis)</span>
                                </div>
                                <VerificationBadge status={artisan.verification_status} className="mt-2" />
                              </div>
                            </div>
                            <p className="text-sm text-gray-600 mt-4 line-clamp-3">{artisan.bio}</p>
                          </CardContent>
                          <div className="p-6 pt-0">
                            <Button onClick={() => navigate(`/artisan/${artisan.id}`)} className="w-full">
                              Voir le profil
                            </Button>
                          </div>
                        </Card>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>

              <section className="section-padding bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                    Catégories de services à {cityName}
                  </h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {categories.map((category, index) => (
                      <motion.div key={category.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.1 }}>
                        <Link to={`/search?city=${cityName}&category=${encodeURIComponent(category.name_fr)}`}>
                          <Card className="card-hover cursor-pointer group">
                            <CardContent className="p-6 text-center">
                              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                                {getIcon(category.icon_name)}
                              </div>
                              <h3 className="text-lg font-semibold text-gray-900 mb-2">{language === 'fr' ? category.name_fr : category.name_en}</h3>
                            </CardContent>
                          </Card>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>
            </>
          )}
        </main>
        <Footer />
      </div>
    </>
  );
};

export default CityPage;
