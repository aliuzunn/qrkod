import React, { useState } from 'react';
import { Settings } from 'lucide-react';
import { AppProvider } from './contexts/AppContext';
import { Layout } from './components/Layout';
import { CustomerMenu } from './components/CustomerMenu';
import { AdminPanel } from './components/admin/AdminPanel';

function App() {
  const [showAdmin, setShowAdmin] = useState(false);

  // Check if we're on the admin route
  React.useEffect(() => {
    const path = window.location.pathname;
    if (path === '/admin') {
      setShowAdmin(true);
    } else if (path === '/menu') {
      setShowAdmin(false);
    }
  }, []);

  const handleAdminToggle = () => {
    setShowAdmin(!showAdmin);
    // Update URL without page refresh
    window.history.pushState(null, '', showAdmin ? '/menu' : '/admin');
  };

  return (
    <AppProvider>
      <Layout>
        {showAdmin ? (
          <AdminPanel />
        ) : (
          <>
            <CustomerMenu />
            {/* Admin Access Button - Hidden in production, you might want to remove this */}
            <button
              onClick={handleAdminToggle}
              className="fixed bottom-20 right-4 bg-gray-800 text-white p-3 rounded-full shadow-lg hover:bg-gray-700 transition-colors z-50"
              title="Admin Panel"
            >
              <Settings size={20} />
            </button>
          </>
        )}
      </Layout>
    </AppProvider>
  );
}

export default App;