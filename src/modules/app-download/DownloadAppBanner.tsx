import { Link } from 'react-router-dom';
import { Smartphone } from 'lucide-react';

export default function DownloadAppBanner() {
  return (
    <Link
      to="/download"
      className="mt-8 flex items-center gap-3 rounded-2xl border border-black/10 bg-bq-bg p-4 transition hover:border-black/30"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bq-dark">
        <Smartphone size={18} className="text-lime-300" />
      </span>
      <span>
        <span className="block text-sm font-bold">Install the app to show your QR offline</span>
        <span className="block text-xs text-black/50">Your biodata works without internet, right from your phone.</span>
      </span>
    </Link>
  );
}
