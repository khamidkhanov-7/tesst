import { Award, Target, Shield } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export const About = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-gray-50">
      <div
        className="relative h-64 bg-gradient-to-r from-blue-600 to-blue-800 flex items-center"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <h1 className="text-4xl font-bold text-white">{t('aboutUs')}</h1>
          <p className="text-blue-100 mt-2">{t('aboutCompany')}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12 mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">{t('aboutCompany')}</h2>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            {t('aboutDescription')}
          </p>
          <p className="text-lg text-gray-700 leading-relaxed">
            {t('missionDescription')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div className="bg-white rounded-2xl shadow-sm p-8">
            <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
              <Target className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('ourMission')}</h3>
            <p className="text-gray-700 leading-relaxed">
              {t('missionDescription')}
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-8">
            <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
              <Award className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">{t('ourValues')}</h3>
            <p className="text-gray-700 leading-relaxed">
              {t('aboutDescription')}
            </p>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">{t('ourValues')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-sm p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{t('quality')}</h3>
              <p className="text-gray-600">{t('qualityDesc')}</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{t('innovation')}</h3>
              <p className="text-gray-600">{t('innovationDesc')}</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{t('reliability')}</h3>
              <p className="text-gray-600">{t('reliabilityDesc')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
