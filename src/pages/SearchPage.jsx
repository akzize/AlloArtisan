import React, { useState, useEffect, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Search, MapPin, Star, MessageSquare, Heart, SlidersHorizontal, Loader2, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/components/ui/use-toast';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import VerificationBadge from '@/components/VerificationBadge';
import { supabase } from '@/lib/customSupabaseClient';
import { useAuth } from '@/contexts/SupabaseAuthContext';

const SearchPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [filters, setFilters] = useState({
    city: searchParams.get('city') || 'all',
    category: searchParams.get('category') || 'all',
    availability: searchParams.get('availability') || 'all',
    verification: searchParams.get('verification') || 'all',
  });
  const [sortBy, setSortBy] = useState('rating');
  const [favorites, setFavorites] = useState([]);
  const [artisans, setArtisans] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const { t, language } = useLanguage();
  const { toast } = useToast();
  const navigate = useNavigate();
  const { user } = useAuth();

  const cities = ['Montréal', 'Québec', 'Laval', 'Gatineau', 'Longueuil', 'Sherbrooke'];
  const availabilities = {
    'all': t('allAvailabilities'),
    'this_week': t('availableThisWeek'),
    'next_week': t('availableNextWeek'),
    'in_2_weeks': t('availableIn2Weeks'),
  };
  const verificationStatuses = {
    'all': t('allStatuses'),
    'verified': t('verified'),
    'identity_verified': t('identityVerified'),
    'not_verified': t('notVerified'),
  };

  const fetchCategories = useCallback(async () => {
    const { data, error } = await supabase.from('artisan_categories').select('*').order('name_fr', { ascending: true });
    if (error) {
      toast({ title: t('error'), description: "Impossible de charger les catégories.", variant: 'destructive' });
    } else {
      setCategories(data);
    }
  }, [t, toast]);

  const fetchArtisans = useCallback(async () => {
    if (!user) {
      setArtisans([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    let query = supabase
      .from('profiles')
      .select('id, first_name, last_name, city, avatar_url, verification_status, artisans!inner(bio, specialty)')
      .eq('user_type', 'artisan');

    if (searchQuery) {
      query = query.or(`first_name.ilike.%${searchQuery}%,last_name.ilike.%${searchQuery}%,artisans.bio.ilike.%${searchQuery}%,artisans.specialty.ilike.%${searchQuery}%`);
    }
    if (filters.city !== 'all') {
      query = query.eq('city', filters.city);
    }
    if (filters.category !== 'all') {
      query = query.eq('artisans.specialty', filters.category);
    }
    if (filters.availability !== 'all') {
      query = query.eq('artisans.availability', filters.availability);
    }
    if (filters.verification !== 'all') {
      query = query.eq('verification_status', filters.verification);
    }

    const { data, error } = await query;

    if (error) {
      toast({ title: t('error'), description: "Impossible de charger les artisans.", variant: 'destructive' });
      setArtisans([]);
    } else {
      const mappedData = data.map(profile => ({
        ...profile,
        ...profile.artisans,
        specialty: profile.artisans.specialty,
        rating: 4.5 + Math.random() * 0.5, // Mock rating
        reviewCount: Math.floor(Math.random() * 200), // Mock review count
      }));
      setArtisans(mappedData);
    }
    setLoading(false);
  }, [searchQuery, filters, t, toast, user]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    fetchArtisans();
    const newSearchParams = new URLSearchParams();
    if (searchQuery) newSearchParams.set('q', searchQuery);
    if (filters.city !== 'all') newSearchParams.set('city', filters.city);
    if (filters.category !== 'all') newSearchParams.set('category', filters.category);
    if (filters.availability !== 'all') newSearchParams.set('availability', filters.availability);
    if (filters.verification !== 'all') newSearchParams.set('verification', filters.verification);
    setSearchParams(newSearchParams, { replace: true });
  }, [fetchArtisans, searchQuery, filters, setSearchParams]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const sortedArtisans = [...artisans].sort((a, b) => {
    switch (sortBy) {
      case 'rating': return b.rating - a.rating;
      case 'reviews': return b.reviewCount - a.reviewCount;
      case 'name': return a.first_name.localeCompare(b.first_name);
      default: return 0;
    }
  });

  const toggleFavorite = (artisanId) => {
    setFavorites(prev => prev.includes(artisanId) ? prev.filter(id => id !== artisanId) : [...prev, artisanId]);
    toast({ title: favorites.includes(artisanId) ? 'Retiré des favoris' : 'Ajouté aux favoris' });
  };

  const handleContact = (artisan) => {
    if (!user) {
      toast({ title: t('mustBeLoggedIn'), description: 'Veuillez vous connecter pour contacter un artisan.', variant: 'destructive' });
      return;
    }
    navigate('/messages', { state: { recipient: artisan } });
  };
  
  const pageTitle = language === 'fr' ? 'Rechercher un artisan qualifié au Québec | AlloArtisan' : 'Search for Qualified Contractors in Quebec | AlloArtisan';
  const pageDescription = language === 'fr' ? 'Trouvez rapidement un artisan qualifié près de chez vous pour vos travaux. Plombier Montréal, électricien Québec, rénovation Laval. Artisans certifiés et vérifiés.' : 'Quickly find a qualified contractor near you for your projects. Plumber Montreal, electrician Quebec City, renovation Laval. Certified and verified contractors.';
  const pageKeywords = language === 'fr' ? 'recherche artisan Québec, devis travaux, rénovation résidentielle, dépannage maison, services habitation Québec, professionnels rénovation' : 'search contractor Quebec, work quotes, residential renovation, home repair, housing services Quebec, renovation professionals';

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={pageKeywords} />
      </Helmet>

      <div className="min-h-screen bg-gray-50">
        <Header />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow">
          <section className="bg-white rounded-lg shadow-sm p-6 mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-6 flex items-center"><SlidersHorizontal className="w-6 h-6 mr-3 text-blue-600" />{t('search')} un artisan qualifié</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <Input type="text" placeholder={t('heroSearchPlaceholder')} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="h-12 lg:col-span-3" aria-label={t('heroSearchPlaceholder')} />
              <Select value={filters.category} onValueChange={(v) => handleFilterChange('category', v)}><SelectTrigger className="h-12" aria-label={t('specialty')}><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">{t('allSpecialties')}</SelectItem>{categories.map(cat => (<SelectItem key={cat.id} value={cat.name_fr}>{language === 'fr' ? cat.name_fr : cat.name_en}</SelectItem>))}</SelectContent></Select>
              <Select value={filters.city} onValueChange={(v) => handleFilterChange('city', v)}><SelectTrigger className="h-12" aria-label={t('city')}><SelectValue /></SelectTrigger><SelectContent><SelectItem value="all">{t('allCities')}</SelectItem>{cities.map(city => (<SelectItem key={city} value={city}>{city}</SelectItem>))}</SelectContent></Select>
              <Select value={filters.availability} onValueChange={(v) => handleFilterChange('availability', v)}><SelectTrigger className="h-12" aria-label={t('availability')}><SelectValue /></SelectTrigger><SelectContent>{Object.entries(availabilities).map(([key, value]) => (<SelectItem key={key} value={key}>{value}</SelectItem>))}</SelectContent></Select>
              <Select value={filters.verification} onValueChange={(v) => handleFilterChange('verification', v)}><SelectTrigger className="h-12" aria-label={t('verificationStatus')}><SelectValue /></SelectTrigger><SelectContent>{Object.entries(verificationStatuses).map(([key, value]) => (<SelectItem key={key} value={key}>{value}</SelectItem>))}</SelectContent></Select>
            </div>
            <div className="flex justify-between items-center mt-4">
              <p className="text-gray-600">{user ? `${sortedArtisans.length} artisan${sortedArtisans.length !== 1 ? 's' : ''} trouvé${sortedArtisans.length !== 1 ? 's' : ''}` : 'Connectez-vous pour voir les résultats'}</p>
              <Select value={sortBy} onValueChange={setSortBy}><SelectTrigger className="w-48" aria-label={t('sortBy')}><SelectValue /></SelectTrigger><SelectContent><SelectItem value="rating">{t('bestRating')}</SelectItem><SelectItem value="reviews">{t('mostReviews')}</SelectItem><SelectItem value="name">{t('nameAZ')}</SelectItem></SelectContent></Select>
            </div>
          </section>

          {loading ? (
            <div className="flex justify-center items-center py-12">
              <Loader2 className="w-12 h-12 animate-spin text-blue-600" />
            </div>
          ) : !user ? (
            <Card className="text-center p-12">
              <Lock className="w-16 h-16 text-blue-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Connectez-vous pour trouver un artisan</h2>
              <p className="text-gray-600 mb-6">La recherche d'artisans est réservée aux membres. Créez un compte ou connectez-vous pour commencer.</p>
              <div className="flex justify-center gap-4">
                <Button asChild className="btn-gradient"><Link to="/login">Se connecter</Link></Button>
                <Button asChild variant="outline"><Link to="/register">Créer un compte</Link></Button>
              </div>
            </Card>
          ) : (
            <div className="grid gap-6">
              {sortedArtisans.map((artisan, index) => (
                <motion.div key={artisan.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: index * 0.1 }}>
                  <Card className="card-hover">
                    <CardContent className="p-6">
                      <div className="flex flex-col lg:flex-row gap-6">
                        <div className="flex items-start space-x-4 flex-1">
                          <img  src={artisan.avatar_url || `https://api.dicebear.com/6x/initials/svg?seed=${artisan.first_name} ${artisan.last_name}`} alt={`Photo de profil de ${artisan.first_name} ${artisan.last_name}, professionnel en ${artisan.specialty} à ${artisan.city} pour travaux et rénovation.`} /><img  alt="A person working in a workshop" class="w-20 h-20 rounded-full object-cover" src="https://images.unsplash.com/photo-1649696541574-9e74c5cf34b5" />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2 flex-wrap">
                              <h3 className="text-xl font-semibold text-gray-900 cursor-pointer hover:underline" onClick={() => navigate(`/artisan/${artisan.id}`)}>{artisan.first_name} {artisan.last_name}</h3>
                              <VerificationBadge status={artisan.verification_status} />
                            </div>
                            <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                              <span className="font-medium text-blue-600">{artisan.specialty}</span>
                              <div className="flex items-center"><MapPin className="w-4 h-4 mr-1" />{artisan.city}</div>
                            </div>
                            <div className="flex items-center gap-2 mb-3">
                              <div className="flex items-center"><Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" /><span className="font-medium">{artisan.rating.toFixed(1)}</span></div>
                              <span className="text-gray-500">({artisan.reviewCount} avis)</span>
                            </div>
                            <p className="text-gray-700 mb-3 text-sm">{artisan.bio?.substring(0, 150)}{artisan.bio?.length > 150 ? '...' : ''}</p>
                          </div>
                        </div>
                        <div className="flex flex-col gap-3 lg:w-48">
                          <Button className="btn-gradient" onClick={() => navigate(`/artisan/${artisan.id}`)}>Voir le profil</Button>
                          <Button variant="outline" onClick={() => handleContact(artisan)}><MessageSquare className="w-4 h-4 mr-2" />Contacter</Button>
                          <Button variant="outline" size="icon" onClick={() => toggleFavorite(artisan.id)} className="absolute top-4 right-4 bg-white/70 backdrop-blur-sm" aria-label="Ajouter aux favoris"><Heart className={`w-4 h-4 ${favorites.includes(artisan.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} /></Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}

          {!loading && user && sortedArtisans.length === 0 && (
            <div className="text-center py-12">
              <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Aucun artisan trouvé</h3>
              <p className="text-gray-600">Essayez de modifier vos critères de recherche</p>
            </div>
          )}
        </main>

        <Footer />
      </div>
    </>
  );
};

export default SearchPage;