import { NavigationContainer } from '@react-navigation/native';
import { useEffect, useState } from 'react';

import AppStack from './AppStack';
import AuthStack from './AuthStack';
import SplashScreen from '@/features/SplashScreen';

export default function RootNavigator() {
  const [isLoading, setIsLoading] = useState(true);

  const isAuthenticated = true;

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      {isAuthenticated ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
}
