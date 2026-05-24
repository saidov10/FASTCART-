
import { useTranslation } from 'react-i18next';

export const I18nButton = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const nextLanguage = i18n.language === 'ru' ? 'en' : 'ru';
    i18n.changeLanguage(nextLanguage);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="px-4 py-2 font-bold text-sm tracking-wide text-gray-700 bg-white border border-gray-300 rounded-lg shadow-sm transition-all duration-200 hover:bg-gray-50 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 active:scale-95"
    >
      
      {i18n.language === 'en' ? 'EN' : 'RU'}
    </button>
  );
};

export default I18nButton;