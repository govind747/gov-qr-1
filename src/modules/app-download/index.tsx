import type { RouteObject } from 'react-router-dom';
import type { Module } from '@/core/types/module';
import DownloadPage from './DownloadPage';
import DownloadAppBanner from './DownloadAppBanner';
import { registerDashboardSlot } from '@/core/ui/dashboardSlots';

registerDashboardSlot('share-qr-below', <DownloadAppBanner />);

const appDownloadRoutes: RouteObject[] = [
  { path: '/download', element: <DownloadPage /> },
];

const appDownloadModule: Module = {
  id: 'app-download',
  routes: appDownloadRoutes,
};

export default appDownloadModule;
