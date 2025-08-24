
import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Loader2, CheckCircle, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const useQuery = () => {
    return new URLSearchParams(useLocation().search);
}

const ConfirmEmailPage = () => {
    const query = useQuery();
    const error = query.get('error_description');

    // This page is just for user feedback. The actual confirmation is handled by Supabase via the link.
    // The onAuthStateChange listener will detect the user session and redirect them.
    
    useEffect(() => {
        // You could add a small delay and then redirect to login,
        // but it's often better to let the user initiate the next action.
    }, []);

    if (error) {
        return (
            <main className="min-h-full flex flex-col items-center justify-center text-center p-6 bg-gradient-to-br from-slate-50 to-blue-50">
                 <div className="bg-white shadow-xl rounded-2xl p-8 max-w-md">
                    <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
                    <h1 className="text-2xl font-bold text-slate-900">Erreur de Confirmation</h1>
                    <p className="mt-2 text-slate-600">
                        Une erreur est survenue lors de la confirmation de votre adresse e-mail.
                    </p>
                    <p className="mt-2 text-sm text-red-600 bg-red-50 p-2 rounded-md">
                        {error}
                    </p>
                    <Button asChild className="mt-6 w-full btn-gradient">
                        <Link to="/login">Retourner à la connexion</Link>
                    </Button>
                </div>
            </main>
        );
    }
    
    return (
        <main className="min-h-full flex flex-col items-center justify-center text-center p-6 bg-gradient-to-br from-slate-50 to-blue-50">
             <div className="bg-white shadow-xl rounded-2xl p-8 max-w-md">
                <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                <h1 className="text-2xl font-bold text-slate-900">Email Confirmé !</h1>
                <p className="mt-2 text-slate-600">
                    Votre compte a été activé avec succès. Vous pouvez maintenant vous connecter.
                </p>
                <Button asChild className="mt-6 w-full btn-gradient">
                    <Link to="/login">Se Connecter</Link>
                </Button>
            </div>
        </main>
    );
};

export default ConfirmEmailPage;
