import { useState } from 'react';
import { AppScreen, AssessmentResponse, Booking } from './types';
import LoginScreen from './pages/LoginScreen';
import HomeScreen from './pages/HomeScreen';
import QuestionnaireScreen from './pages/QuestionnaireScreen';
import ResultsScreen from './pages/ResultsScreen';
import ConfirmedScreen from './pages/ConfirmedScreen';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('login');
  const [user, setUser] = useState('');
  const [assessment, setAssessment] = useState<AssessmentResponse | null>(null);
  const [booking, setBooking] = useState<Booking | null>(null);

  switch (screen) {
    case 'login':
      return <LoginScreen onLogin={(name) => { setUser(name); setScreen('home'); }} />;
    case 'home':
      return <HomeScreen user={user} booking={booking} onStartBooking={() => setScreen('questionnaire')} />;
    case 'questionnaire':
      return (
        <QuestionnaireScreen
          onComplete={(r) => { setAssessment(r); setScreen('results'); }}
          onCancel={() => setScreen('home')}
        />
      );
    case 'results':
      return assessment ? (
        <ResultsScreen
          assessment={assessment}
          onBooked={(b) => { setBooking(b); setScreen('confirmed'); }}
          onCancel={() => setScreen('home')}
        />
      ) : null;
    case 'confirmed':
      return booking ? <ConfirmedScreen booking={booking} onReturnHome={() => setScreen('home')} /> : null;
    default:
      return null;
  }
}
