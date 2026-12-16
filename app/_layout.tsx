import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { LoadingSplash } from '../components/LoadingSplash';
import { FinanceProvider } from '../src/context/FinanceContext';

export default function RootLayout() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <FinanceProvider>
      <StatusBar style={showSplash ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="add-transaction"
          options={{
            presentation: 'modal',
            headerShown: true,
            title: 'Nuevo movimiento',
          }}
        />
      </Stack>
      {showSplash && <LoadingSplash onFinish={() => setShowSplash(false)} />}
    </FinanceProvider>
  );
}
