import { useEffect, useState } from 'react';
import { Calendar } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { supabase } from '../lib/supabase';

interface NewsItem {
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

export const News = () => {
  const { language, t } = useLanguage();
  const [news, setNews] = useState<NewsItem[]>([]);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    const { data, error } = await supabase
      .from('news')
      .select('*')
      .order('published_at', { ascending: false });

    if (!error && data) {
      setNews(data);
    }
  };

  const getTitle = (newsItem: NewsItem) => {
    return newsItem[`title_${language}` as keyof NewsItem] as string;
  };

  const getContent = (newsItem: NewsItem) => {
    return newsItem[`content_${language}` as keyof NewsItem] as string;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'uz' ? 'uz-UZ' : language === 'ru' ? 'ru-RU' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="relative h-64 bg-gradient-to-r from-blue-600 to-blue-800 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <h1 className="text-4xl font-bold text-white">{t('news')}</h1>
          <p className="text-blue-100 mt-2">{t('latestNews')}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {news.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No news available</p>
          </div>
        ) : (
          <div className="space-y-8">
            {news.map((newsItem) => (
              <div
                key={newsItem.id}
                className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="relative h-64 md:h-auto overflow-hidden bg-gray-200">
                    {newsItem.image_url ? (
                      <img
                        src={newsItem.image_url}
                        alt={getTitle(newsItem)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        No image
                      </div>
                    )}
                  </div>
                  <div className="md:col-span-2 p-6 md:p-8">
                    <div className="flex items-center space-x-2 text-sm text-gray-500 mb-3">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(newsItem.published_at)}</span>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">
                      {getTitle(newsItem)}
                    </h2>
                    <p className="text-gray-700 leading-relaxed">{getContent(newsItem)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
