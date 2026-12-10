import React from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { ErrorBoundary } from './components/application/ErrorBoundary';
import { APP_ERROR_COPY } from './constants/app-err-copy';
import { HomeScreen } from './screens/HomeScreen';

export const App: React.FC = () => {
  return (
    <ErrorBoundary fallbackTitle={APP_ERROR_COPY.title} fallbackMessage={APP_ERROR_COPY.message}>
      <HomeScreen />
      <Analytics />
      <SpeedInsights />
    </ErrorBoundary>
  );
};
