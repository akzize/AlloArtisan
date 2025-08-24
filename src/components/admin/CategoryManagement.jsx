
import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/customSupabaseClient';
import { useToast } from '@/components/ui/use-toast';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Edit, Save, X, PlusCircle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/contexts/LanguageContext';

const CategoryManagement = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingCategory, setEditingCategory] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const { toast } = useToast();
  const { t } = useLanguage();

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoading(true);
    const { data, error } = await supabase.from('artisan_categories').select('*').order('name_fr');
    if (error) {
      toast({ title: 'Erreur', description: 'Impossible de charger les catégories.', variant: 'destructive' });
    } else {
      setCategories(data);
    }
    setLoading(false);
  };

  const handleEdit = (category) => {
    setEditingCategory({ ...category });
    setIsDialogOpen(true);
  };

  const handleSave = async () => {
    if (!editingCategory) return;

    const { id, ...updateData } = editingCategory;
    const { error } = await supabase
      .from('artisan_categories')
      .update(updateData)
      .eq('id', id);

    if (error) {
      toast({ title: 'Erreur', description: 'Impossible de sauvegarder la catégorie.', variant: 'destructive' });
    } else {
      toast({ title: 'Succès', description: 'Catégorie mise à jour.' });
      setIsDialogOpen(false);
      setEditingCategory(null);
      fetchCategories();
    }
  };

  const handleInputChange = (field, value) => {
    setEditingCategory(prev => ({ ...prev, [field]: value }));
  };

  if (loading) {
    return <div className="flex justify-center items-center p-8"><Loader2 className="w-8 h-8 animate-spin" /></div>;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex justify-between items-center">
          {t('categoryManagement')}
          <Button onClick={() => toast({ title: t('notImplemented') })}>
            <PlusCircle className="w-4 h-4 mr-2" />
            {t('addCategory')}
          </Button>
        </CardTitle>
        <CardDescription>Gérez les catégories de métiers disponibles sur la plateforme.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="border rounded-lg">
          <div className="grid grid-cols-4 font-semibold p-4 border-b bg-gray-50">
            <div>Nom (FR)</div>
            <div>Nom (EN)</div>
            <div className="col-span-2">Action</div>
          </div>
          {categories.map(category => (
            <div key={category.id} className="grid grid-cols-4 items-center p-4 border-b last:border-b-0">
              <div>{category.name_fr}</div>
              <div>{category.name_en}</div>
              <div className="col-span-2">
                <Button variant="outline" size="sm" onClick={() => handleEdit(category)}>
                  <Edit className="w-4 h-4 mr-2" />
                  Modifier
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <DialogHeader>
            <DialogTitle>Modifier la catégorie</DialogTitle>
            <DialogDescription>
              Mettez à jour les informations de la catégorie.
            </DialogDescription>
          </DialogHeader>
          {editingCategory && (
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name_fr" className="text-right">Nom (FR)</Label>
                <Input id="name_fr" value={editingCategory.name_fr} onChange={(e) => handleInputChange('name_fr', e.target.value)} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name_en" className="text-right">Nom (EN)</Label>
                <Input id="name_en" value={editingCategory.name_en} onChange={(e) => handleInputChange('name_en', e.target.value)} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="description_fr" className="text-right">Description (FR)</Label>
                <Textarea id="description_fr" value={editingCategory.description_fr || ''} onChange={(e) => handleInputChange('description_fr', e.target.value)} className="col-span-3" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="description_en" className="text-right">Description (EN)</Label>
                <Textarea id="description_en" value={editingCategory.description_en || ''} onChange={(e) => handleInputChange('description_en', e.target.value)} className="col-span-3" />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}><X className="w-4 h-4 mr-2" />Annuler</Button>
            <Button onClick={handleSave}><Save className="w-4 h-4 mr-2" />Sauvegarder</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
};

export default CategoryManagement;
