import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { supabase } from '@/lib/customSupabaseClient';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { useToast } from '@/components/ui/use-toast';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Star, Loader2, MessageSquare } from 'lucide-react';

const StarRating = ({ rating }) => (
  <div className="flex items-center">
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
      />
    ))}
  </div>
);

const ReviewCard = ({ review }) => {
  const reviewer = review.reviewer_id;
  return (
    <div className="p-4 border rounded-lg bg-white">
      <div className="flex items-start space-x-4">
        <Avatar>
          <AvatarImage src={reviewer.avatar_url} />
          <AvatarFallback>{reviewer.first_name?.[0]}{reviewer.last_name?.[0]}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold">{reviewer.first_name} {reviewer.last_name}</h4>
            <span className="text-sm text-gray-500">{new Date(review.created_at).toLocaleDateString()}</span>
          </div>
          <StarRating rating={review.rating} />
          <p className="mt-2 text-gray-700">{review.comment}</p>
        </div>
      </div>
    </div>
  );
};

const ReviewsPage = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [reviewsReceived, setReviewsReceived] = useState([]);
  const [reviewsGiven, setReviewsGiven] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;

    const fetchReviews = async () => {
      setLoading(true);
      
      // Fetch reviews received by the user
      const { data: received, error: receivedError } = await supabase
        .from('reviews')
        .select('*, reviewer_id(*)')
        .eq('reviewee_id', user.id)
        .order('created_at', { ascending: false });

      if (receivedError) {
        toast({ title: 'Erreur', description: 'Impossible de charger les évaluations reçues.', variant: 'destructive' });
      } else {
        setReviewsReceived(received);
      }

      // Fetch reviews given by the user
      const { data: given, error: givenError } = await supabase
        .from('reviews')
        .select('*, reviewee_id(*)')
        .eq('reviewer_id', user.id)
        .order('created_at', { ascending: false });

      if (givenError) {
        toast({ title: 'Erreur', description: 'Impossible de charger les évaluations données.', variant: 'destructive' });
      } else {
        setReviewsGiven(given);
      }

      setLoading(false);
    };

    fetchReviews();
  }, [user, toast]);

  return (
    <>
      <Helmet>
        <title>Mes Évaluations | AlloArtisan</title>
        <meta name="description" content="Consultez les évaluations que vous avez reçues et données sur AlloArtisan." />
      </Helmet>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Mes Évaluations</CardTitle>
                <CardDescription>Consultez les avis sur vos prestations et ceux que vous avez laissés.</CardDescription>
              </CardHeader>
              <CardContent>
                {loading ? (
                  <div className="flex justify-center items-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin" />
                  </div>
                ) : (
                  <Tabs defaultValue="received" className="w-full">
                    <TabsList className="grid w-full grid-cols-2">
                      <TabsTrigger value="received">Évaluations Reçues ({reviewsReceived.length})</TabsTrigger>
                      <TabsTrigger value="given">Évaluations Données ({reviewsGiven.length})</TabsTrigger>
                    </TabsList>
                    <TabsContent value="received" className="mt-4">
                      {reviewsReceived.length > 0 ? (
                        <div className="space-y-4">
                          {reviewsReceived.map(review => <ReviewCard key={review.id} review={review} />)}
                        </div>
                      ) : (
                        <div className="text-center py-12 text-gray-500">
                          <Star className="mx-auto h-12 w-12 text-gray-400" />
                          <h3 className="mt-2 text-sm font-medium text-gray-900">Aucune évaluation reçue</h3>
                          <p className="mt-1 text-sm text-gray-500">Vous n'avez pas encore reçu d'évaluation.</p>
                        </div>
                      )}
                    </TabsContent>
                    <TabsContent value="given" className="mt-4">
                      {reviewsGiven.length > 0 ? (
                        <div className="space-y-4">
                          {reviewsGiven.map(review => <ReviewCard key={review.id} review={{...review, reviewer_id: user, reviewee_id: review.reviewee_id}} />)}
                        </div>
                      ) : (
                        <div className="text-center py-12 text-gray-500">
                          <MessageSquare className="mx-auto h-12 w-12 text-gray-400" />
                          <h3 className="mt-2 text-sm font-medium text-gray-900">Aucune évaluation donnée</h3>
                          <p className="mt-1 text-sm text-gray-500">Vous n'avez pas encore laissé d'évaluation.</p>
                        </div>
                      )}
                    </TabsContent>
                  </Tabs>
                )}
              </CardContent>
            </Card>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default ReviewsPage;