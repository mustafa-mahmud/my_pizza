import { SplashScreen, Stack } from 'expo-router';
import './../global.css';
import { useFonts } from 'expo-font';
import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    'Quicksand-Bold': require('./../assets/fonts/Quicksand-Bold.ttf'),
    'Quicksand-Regular': require('./../assets/fonts/Quicksand-Regular.ttf'),
    'Quicksand-SemiBold': require('./../assets/fonts/Quicksand-SemiBold.ttf'),
    'Quicksand-Light': require('./../assets/fonts/Quicksand-Light.ttf'),
    'Quicksand-Medium': require('./../assets/fonts/Quicksand-Medium.ttf'),
  });

  useEffect(() => {
    if (fontsLoaded) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded]);
  //////////////////////////////////////////////////////
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />
    </>
  );
}
