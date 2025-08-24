import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  Star, MapPin, Phone, Globe, MessageSquare, Heart, Share2, 
  Award, Calendar, CheckCircle, ExternalLink, Camera, Loader2, Lock
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/components/ui/use-toast';
import VerificationBadge from '@/components/VerificationBadge';
import { supabase } from '@/lib/customSupabaseClient';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import RequestQuoteForm from '@/components/RequestQuoteForm';

const ArtisanProfilePage = () => {
  const { id } = useParams();
  const [artisan, setArtisan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const navigate = useNavigate();
  
  const { t } = useLanguage();
  const { toast } = useToast();
  const { user } = useAuth();

  useEffect(() => {
    const fetchArtisan = async () => {
      if (!user) {
        setLoading(false);
        return;
      }
      setLoading(true);
      const { data, error } = await supabase
        .from('profiles')
        .select('*, artisans!inner(*)')
        .eq('id', id)
        .single();

      if (error || !data) {
        toast({ title: t('error'), description: "Artisan non trouvé ou accès non autorisé.", variant: "destructive" });
        navigate('/search');
      } else {
        const mockData = {
          rating: 4.9,
          reviewCount: 127,
          premium: true,
          joinedDate: 'Mars 2020',
          responseTime: '< 2h',
          completedProjects: 156,
          services: [
            'Réparation de fuites', 'Installation de chauffe-eau', 'Rénovation salle de bain',
            'Débouchage de drains', 'Installation de robinetterie', 'Réparation d\'urgence 24/7'
          ],
          portfolio: [
            { id: 1, title: 'Rénovation salle de bain moderne', image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=400&h=300&fit=crop', description: 'Rénovation complète avec douche italienne' },
            { id: 2, title: 'Installation système de chauffage', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop', description: 'Installation d\'un système de chauffage radiant' },
          ]
        };
        setArtisan({ ...data, ...data.artisans, ...mockData });
      }
      setLoading(false);
    };

    fetchArtisan();
  }, [id, navigate, toast, t, user]);

  const reviews = [
    { id: 1, name: 'Marie Tremblay', rating: 5, date: '15 mars 2024', comment: 'Excellent travail ! Pierre est très professionnel et ponctuel. La réparation de ma fuite a été faite rapidement et proprement.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face' },
    { id: 2, name: 'Jean Martin', rating: 5, date: '8 mars 2024', comment: 'Service impeccable pour l\'installation de mon chauffe-eau. Je recommande vivement !', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face' },
    { id: 3, name: 'Sophie Gagnon', rating: 4, date: '1 mars 2024', comment: 'Très satisfaite de la rénovation de ma salle de bain. Travail de qualité et respect des délais.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' }
  ];

  const handleFavorite = () => { setIsFavorite(!isFavorite); toast({ title: isFavorite ? 'Retiré des favoris' : 'Ajouté aux favoris' }); };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast({ title: 'Lien copié', description: 'Le lien du profil a été copié.' });
  };
  
  if (loading) {
    return <div className="min-h-screen flex items-center justify-center"><Loader2 className="w-12 h-12 animate-spin text-blue-600" /></div>;
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow">
          <Card className="text-center p-12">
            <Lock className="w-16 h-16 text-blue-500 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Accès réservé aux membres</h1>
            <p className="text-gray-600 mb-6">Pour consulter le profil des artisans et demander un devis, veuillez vous connecter ou créer un compte.</p>
            <div className="flex justify-center gap-4">
              <Button asChild className="btn-gradient"><Link to="/login">Se connecter</Link></Button>
              <Button asChild variant="outline"><Link to="/register">Créer un compte</Link></Button>
            </div>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  if (!artisan) {
    return null; // or a not found component
  }
  
  const fullName = `${artisan.first_name} ${artisan.last_name}`;
  const pageTitle = `${fullName} - ${artisan.specialty} à ${artisan.city} | AlloArtisan`;
  const pageDescription = `${fullName}, ${artisan.specialty} certifié à ${artisan.city}. Note ${artisan.rating}/5. ${artisan.bio.substring(0, 150)}...`;
  const pageKeywords = `${artisan.specialty} ${artisan.city}, ${fullName}, artisan certifié ${artisan.city}, ${artisan.specialty.toLowerCase()} qualifié`;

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
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Card className="mb-8">
              <CardContent className="p-8">
                <div className="flex flex-col lg:flex-row gap-8">
                  <div className="flex flex-col items-center lg:items-start">
                    <Avatar className="w-32 h-32 mb-4"><AvatarImage src={artisan.avatar_url} alt={`Profil de ${fullName}`} /><AvatarFallback className="text-2xl">{artisan.first_name[0]}{artisan.last_name[0]}</AvatarFallback></Avatar>
                    <div className="flex gap-2 mb-4">
                      <Button variant="outline" size="sm" onClick={handleFavorite} className="flex items-center"><Heart className={`w-4 h-4 mr-1 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />Favoris</Button>
                      <Button variant="outline" size="sm" onClick={handleShare} className="flex items-center"><Share2 className="w-4 h-4 mr-1" />Partager</Button>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                      <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">{fullName}</h1>
                        <div className="flex flex-wrap gap-2 mb-4"><VerificationBadge status={artisan.verification_status} /></div>
                        <div className="flex items-center gap-6 text-sm text-gray-600 mb-4 flex-wrap">
                          <div className="flex items-center"><MapPin className="w-4 h-4 mr-1" />{artisan.city}</div>
                          <div className="flex items-center"><Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" /><span className="font-medium">{artisan.rating}</span><span className="ml-1">({artisan.reviewCount} avis)</span></div>
                          <div className="flex items-center"><Calendar className="w-4 h-4 mr-1" />Membre depuis {artisan.joinedDate}</div>
                        </div>
                        <p className="text-gray-700 mb-6 max-w-3xl">{artisan.bio}</p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div><span className="text-gray-500">Tarif horaire</span><p className="font-medium">{artisan.hourly_rate || 'N/A'}</p></div>
                          <div><span className="text-gray-500">Disponibilité</span><p className="font-medium text-green-600">{artisan.availability || 'N/A'}</p></div>
                          <div><span className="text-gray-500">Temps de réponse</span><p className="font-medium">{artisan.responseTime}</p></div>
                          <div><span className="text-gray-500">Projets complétés</span><p className="font-medium">{artisan.completedProjects}</p></div>
                        </div>
                      </div>
                      <div className="flex flex-col gap-3 lg:w-48 mt-6 lg:mt-0">
                        <RequestQuoteForm artisan={artisan} />
                        <div className="flex gap-2">
                          <Button asChild variant="outline" size="sm" className="flex-1"><a href={`tel:${artisan.phone}`}><Phone className="w-4 h-4" /></a></Button>
                          {artisan.website && <Button asChild variant="outline" size="sm" className="flex-1"><a href={artisan.website} target="_blank" rel="noopener noreferrer"><Globe className="w-4 h-4" /></a></Button>}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
            <Tabs defaultValue="services" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="services">Services</TabsTrigger>
                <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
                <TabsTrigger value="reviews">Avis ({artisan.reviewCount})</TabsTrigger>
                <TabsTrigger value="about">À propos</TabsTrigger>
              </TabsList>
              <TabsContent value="services"><Card><CardHeader><CardTitle>Services proposés</CardTitle></CardHeader><CardContent><div className="grid grid-cols-1 md:grid-cols-2 gap-4">{artisan.services.map((service, index) => (<div key={index} className="flex items-center p-3 border rounded-lg"><CheckCircle className="w-5 h-5 text-green-500 mr-3" /><span>{service}</span></div>))}</div></CardContent></Card></TabsContent>
              <TabsContent value="portfolio"><Card><CardHeader><CardTitle className="flex items-center"><Camera className="w-5 h-5 mr-2" />Portfolio de réalisations</CardTitle></CardHeader><CardContent><div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{artisan.portfolio.map((project) => (<motion.div key={project.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }} className="group cursor-pointer" onClick={() => toast({ title: t('notImplemented') })}><div className="relative overflow-hidden rounded-lg"><img  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" src={project.image} alt={project.title} /><img  alt="Modern bathroom after renovation" class="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300" src="https://images.unsplash.com/photo-1653055270282-029e5ba3e3a6" /><div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity duration-300 flex items-center justify-center"><ExternalLink className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" /></div></div><div className="mt-3"><h4 className="font-semibold text-gray-900">{project.title}</h4><p className="text-sm text-gray-600 mt-1">{project.description}</p></div></motion.div>))}</div></CardContent></Card></TabsContent>
              <TabsContent value="reviews"><Card><CardHeader><CardTitle>Avis clients</CardTitle></CardHeader><CardContent><div className="space-y-6">{reviews.map((review) => (<div key={review.id} className="border-b border-gray-200 pb-6 last:border-b-0"><div className="flex items-start space-x-4"><img  className="w-12 h-12 rounded-full object-cover" src={review.avatar} alt={`Photo de ${review.name}`} /><img  alt="Smiling woman profile picture" class="w-12 h-12 rounded-full object-cover" src="https://images.unsplash.com/photo-1653055270282-029e5ba3e3a6" /><div className="flex-1"><div className="flex items-center justify-between mb-2"><h4 className="font-semibold text-gray-900">{review.name}</h4><span className="text-sm text-gray-500">{review.date}</span></div><div className="flex items-center mb-3">{[...Array(5)].map((_, i) => (<Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />))}</div><p className="text-gray-700">{review.comment}</p></div></div></div>))}</div></CardContent></Card></TabsContent>
              <TabsContent value="about"><div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card><CardHeader><CardTitle className="flex items-center"><Award className="w-5 h-5 mr-2" />Certifications</CardTitle></CardHeader><CardContent><div className="space-y-3">{artisan.certifications?.split(',').map((cert, index) => (<div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg"><CheckCircle className="w-5 h-5 text-green-500 mr-3" /><span className="font-medium">{cert.trim()}</span></div>)) || 'N/A'}</div></CardContent></Card>
                  <Card><CardHeader><CardTitle>Informations de contact</CardTitle></CardHeader><CardContent><div className="space-y-4"><div className="flex items-center"><Phone className="w-5 h-5 text-gray-400 mr-3" /><span>{artisan.phone}</span></div>{artisan.website && (<div className="flex items-center"><Globe className="w-5 h-5 text-gray-400 mr-3" /><a href={artisan.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{artisan.website}</a></div>)}<div className="flex items-center"><MapPin className="w-5 h-5 text-gray-400 mr-3" /><span>{artisan.city}, Québec</span></div></div></CardContent></Card>
              </div></TabsContent>
            </Tabs>
          </motion.div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default ArtisanProfilePage;