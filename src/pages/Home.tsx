import { useEffect, useState } from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase } from '../lib/supabase';

interface Product {
  id: string;
  name_en: string;
  name_ru: string;
  name_uz: string;
  description_en: string;
  description_ru: string;
  description_uz: string;
  image_url: string;
  category: string;
}

interface News {
  id: string;
  title_en: string;
  title_ru: string;
  title_uz: string;
  content_en: string;
  content_ru: string;
  content_uz: string;
  image_url: string;
  published_at: string;
}

interface HomeProps {
  onNavigate: (page: string) => void;
}

export const Home = ({ onNavigate }: HomeProps) => {
  const { language, t } = useLanguage();
  const [products, setProducts] = useState<Product[]>([]);
  const [news, setNews] = useState<News[]>([]);

  useEffect(() => {
    fetchProducts();
    fetchNews();
  }, []);

  const fetchProducts = async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('order_index', { ascending: true })
      .limit(4);

    if (!error && data) {
      setProducts(data);
    }
  };

  const fetchNews = async () => {
    const { data, error } = await supabase
      .from('news')
      .select('*')
      .order('published_at', { ascending: false })
      .limit(3);

    if (!error && data) {
      setNews(data);
    }
  };

  const getProductName = (product: Product) => {
    return product[`name_${language}` as keyof Product] as string;
  };

  const getProductDescription = (product: Product) => {
    return product[`description_${language}` as keyof Product] as string;
  };

  const getNewsTitle = (newsItem: News) => {
    return newsItem[`title_${language}` as keyof News] as string;
  };

  const getNewsContent = (newsItem: News) => {
    const content = newsItem[`content_${language}` as keyof News] as string;
    return content.substring(0, 150) + '...';
  };

  return (
    <div className="min-h-screen">
      <section className="relative h-[600px] bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/585419/pexels-photo-585419.jpeg?auto=compress&cs=tinysrgb&w=1920)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              {t('heroTitle')}
            </h1>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              {t('heroSubtitle')}
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => onNavigate('products')}
                className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-semibold px-8 py-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                {t('viewProducts')}
              </button>
              <button
                onClick={() => onNavigate('contacts')}
                className="bg-transparent border-2 border-white hover:bg-white hover:text-gray-900 text-white font-semibold px-8 py-3 rounded-lg transition-all duration-300"
              >
                {t('contactUs')}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">{t('ourProducts')}</h2>
            <button
              onClick={() => onNavigate('products')}
              className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium"
            >
              <span>{t('allProducts')}</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden bg-gray-200">
                  {product.image_url ? (
                    <img
                      src={product.image_url}
                      alt={getProductName(product)}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      No image
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {getProductName(product)}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {getProductDescription(product)}
                  </p>
                  <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium text-sm">
                    <span>{t('readMore')}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {news.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900">{t('latestNews')}</h2>
              <button
                onClick={() => onNavigate('news')}
                className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium"
              >
                <span>{t('allProducts')}</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {news.map((newsItem) => (
                <div
                  key={newsItem.id}
                  className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="relative h-48 overflow-hidden bg-gray-200">
                    {newsItem.image_url ? (
                      <img
                        src={newsItem.image_url}
                        alt={getNewsTitle(newsItem)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        No image
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {getNewsTitle(newsItem)}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">
                      {getNewsContent(newsItem)}
                    </p>
                    <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium text-sm">
                      <span>{t('readMore')}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
