import { useEffect, useState } from 'react';
import { Package, Newspaper, Image, MessageSquare, LogOut } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { supabase } from '../../lib/supabase';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

export const Dashboard = ({ onNavigate }: DashboardProps) => {
  const { signOut } = useAuth();
  const { t } = useLanguage();
  const [stats, setStats] = useState({
    products: 0,
    news: 0,
    gallery: 0,
    messages: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const [productsRes, newsRes, galleryRes, messagesRes] = await Promise.all([
      supabase.from('products').select('id', { count: 'exact', head: true }),
      supabase.from('news').select('id', { count: 'exact', head: true }),
      supabase.from('gallery').select('id', { count: 'exact', head: true }),
      supabase.from('contact_messages').select('id', { count: 'exact', head: true }),
    ]);

    setStats({
      products: productsRes.count || 0,
      news: newsRes.count || 0,
      gallery: galleryRes.count || 0,
      messages: messagesRes.count || 0,
    });
  };

  const handleLogout = async () => {
    await signOut();
    onNavigate('home');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">{t('dashboard')}</h1>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 text-red-600 hover:text-red-700 font-medium"
            >
              <LogOut className="w-5 h-5" />
              <span>{t('logout')}</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-3xl font-bold text-gray-900">{stats.products}</span>
            </div>
            <h3 className="text-gray-600 font-medium">{t('products')}</h3>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Newspaper className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-3xl font-bold text-gray-900">{stats.news}</span>
            </div>
            <h3 className="text-gray-600 font-medium">{t('news')}</h3>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Image className="w-6 h-6 text-orange-600" />
              </div>
              <span className="text-3xl font-bold text-gray-900">{stats.gallery}</span>
            </div>
            <h3 className="text-gray-600 font-medium">{t('gallery')}</h3>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-3xl font-bold text-gray-900">{stats.messages}</span>
            </div>
            <h3 className="text-gray-600 font-medium">{t('messages')}</h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button
            onClick={() => onNavigate('admin-products')}
            className="bg-white rounded-xl shadow-sm p-8 hover:shadow-lg transition-shadow text-left"
          >
            <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <Package className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{t('manageProducts')}</h3>
            <p className="text-gray-600">Add, edit, or remove products</p>
          </button>

          <button
            onClick={() => onNavigate('admin-news')}
            className="bg-white rounded-xl shadow-sm p-8 hover:shadow-lg transition-shadow text-left"
          >
            <div className="w-16 h-16 bg-green-100 rounded-xl flex items-center justify-center mb-4">
              <Newspaper className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{t('manageNews')}</h3>
            <p className="text-gray-600">Manage news articles</p>
          </button>

          <button
            onClick={() => onNavigate('admin-gallery')}
            className="bg-white rounded-xl shadow-sm p-8 hover:shadow-lg transition-shadow text-left"
          >
            <div className="w-16 h-16 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
              <Image className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{t('manageGallery')}</h3>
            <p className="text-gray-600">Manage gallery images</p>
          </button>

          <button
            onClick={() => onNavigate('admin-messages')}
            className="bg-white rounded-xl shadow-sm p-8 hover:shadow-lg transition-shadow text-left"
          >
            <div className="w-16 h-16 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
              <MessageSquare className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">{t('messages')}</h3>
            <p className="text-gray-600">View contact messages</p>
          </button>
        </div>
      </div>
    </div>
  );
};
