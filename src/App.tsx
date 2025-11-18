import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Products } from './pages/Products';
import { Contacts } from './pages/Contacts';
import { Gallery } from './pages/Gallery';
import { News } from './pages/News';
import { Login } from './pages/admin/Login';
import { Dashboard } from './pages/admin/Dashboard';
import { ProductsManager } from './pages/admin/ProductsManager';
import { NewsManager } from './pages/admin/NewsManager';
import { GalleryManager } from './pages/admin/GalleryManager';
import { MessagesManager } from './pages/admin/MessagesManager';

function AppContent() {
  const [currentPage, setCurrentPage] = useState('home');
  const { isAdmin, loading } = useAuth();

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      setCurrentPage(hash);
    }
  }, []);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo(0, 0);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  const adminPages = ['admin', 'admin-products', 'admin-news', 'admin-gallery', 'admin-messages'];
  const isAdminPage = adminPages.includes(currentPage);

  if (isAdminPage && !isAdmin) {
    return <Login onLoginSuccess={() => handleNavigate('admin')} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'about':
        return <About />;
      case 'products':
        return <Products />;
      case 'contacts':
        return <Contacts />;
      case 'gallery':
        return <Gallery />;
      case 'news':
        return <News />;
      case 'admin':
        return <Dashboard onNavigate={handleNavigate} />;
      case 'admin-products':
        return <ProductsManager onNavigate={handleNavigate} />;
      case 'admin-news':
        return <NewsManager onNavigate={handleNavigate} />;
      case 'admin-gallery':
        return <GalleryManager onNavigate={handleNavigate} />;
      case 'admin-messages':
        return <MessagesManager onNavigate={handleNavigate} />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  if (isAdminPage) {
    return renderPage();
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="flex-grow">{renderPage()}</main>
      <Footer />
    </div>
  );
}




function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;
