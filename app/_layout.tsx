import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { FinanceProvider } from '../src/context/FinanceContext';

export default function RootLayout() {
  return (
    <FinanceProvider>
      <StatusBar style="dark" />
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
    </FinanceProvider>
  );
}
