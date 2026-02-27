import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  pt: {
    translation: {
      welcome: 'Bem-vindo ao SaaS Multi-Tenant',
      dashboard: 'Dashboard',
      login: 'Entrar',
      logout: 'Sair',
      // ...adicione mais traduções conforme necessário
    }
  },
  en: {
    translation: {
      welcome: 'Welcome to SaaS Multi-Tenant',
      dashboard: 'Dashboard',
      login: 'Login',
      logout: 'Logout',
      // ...add more translations as needed
    }
  }
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'pt',
  fallbackLng: 'en',
  interpolation: { escapeValue: false }
});

export default i18n;
