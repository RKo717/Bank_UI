import { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import ProspectList from './views/ProspectList';
import ProspectDetail from './views/ProspectDetail';
import MyDealsList from './views/MyDealsList';
import MyDealsDetail from './views/MyDealsDetail';
import Settings from './views/Settings';
import ProposalOverlay from './components/overlays/ProposalOverlay';
import type { View } from './types';

function App() {
  const [currentView, setCurrentView] = useState<View>('PROSPECT_LIST');
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);

  const renderView = () => {
    switch (currentView) {
      case 'PROSPECT_LIST':
        return <ProspectList onViewDetail={() => setCurrentView('PROSPECT_DETAIL')} onOpenOverlay={() => setIsOverlayOpen(true)} />;
      case 'PROSPECT_DETAIL':
        return <ProspectDetail onBack={() => setCurrentView('PROSPECT_LIST')} onOpenOverlay={() => setIsOverlayOpen(true)} />;
      case 'MY_DEALS_LIST':
        return <MyDealsList onViewDetail={() => setCurrentView('MY_DEALS_DETAIL')} />;
      case 'MY_DEALS_DETAIL':
        return <MyDealsDetail onBack={() => setCurrentView('MY_DEALS_LIST')} />;
      case 'SETTINGS':
        return <Settings />;
      default:
        return <ProspectList onViewDetail={() => setCurrentView('PROSPECT_DETAIL')} onOpenOverlay={() => setIsOverlayOpen(true)} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-neutral-50 font-body">
      <Sidebar currentView={currentView} onChangeView={setCurrentView} />
      <main className="flex-1 overflow-auto h-screen relative">
        {renderView()}
      </main>
      <ProposalOverlay isOpen={isOverlayOpen} onClose={() => setIsOverlayOpen(false)} />
    </div>
  );
}

export default App;
