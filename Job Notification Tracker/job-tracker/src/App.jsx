import React from 'react';
import JTTestPage from './pages/jt-07-test';
import JTShipPage from './pages/jt-08-ship';
import JTProofPage from './pages/jt-proof';

export default function App() {
  const path = window.location.pathname;

  if (path === '/jt/proof') return <JTProofPage />;
  if (path === '/jt/08-ship') return <JTShipPage />;
  return <JTTestPage />;
}
