import { AppProvider, useApp } from './AppContext';
import Onboarding from './screens/Onboarding';
import ProfileSetup from './screens/ProfileSetup';
import Dashboard from './screens/Dashboard';
import Assistant from './screens/Assistant';
import CropAdvisor from './screens/CropAdvisor';
import CropDoctor from './screens/CropDoctor';
import Guide from './screens/Guide';
import Weather from './screens/Weather';
import Mandi from './screens/Mandi';
import CalendarScreen from './screens/CalendarScreen';
import FarmProfile from './screens/FarmProfile';

function Router() {
  const { screen } = useApp();
  switch (screen) {
    case 'onboarding':
      return <Onboarding />;
    case 'profileSetup':
      return <ProfileSetup />;
    case 'dashboard':
      return <Dashboard />;
    case 'assistant':
      return <Assistant />;
    case 'cropAdvisor':
      return <CropAdvisor />;
    case 'cropDoctor':
      return <CropDoctor />;
    case 'guide':
      return <Guide />;
    case 'weather':
      return <Weather />;
    case 'mandi':
      return <Mandi />;
    case 'calendar':
      return <CalendarScreen />;
    case 'farmProfile':
      return <FarmProfile />;
    default:
      return <Dashboard />;
  }
}

export default function App() {
  return (
    <AppProvider>
      <div className="max-w-2xl mx-auto min-h-screen bg-cream-50">
        <Router />
      </div>
    </AppProvider>
  );
}
