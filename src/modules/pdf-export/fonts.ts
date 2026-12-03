import { Font } from '@react-pdf/renderer';

// Local font files avoid a network fetch at PDF-build time; a blocked CDN
// request would fail PDF generation entirely.
import interRegularUrl from './inter-regular.woff2';
import interBoldUrl from './inter-bold.woff2';

let registered = false;

export function registerPdfFont() {
  if (registered) return;
  Font.register({
    family: 'Inter',
    fonts: [
      { src: interRegularUrl, fontWeight: 400 },
      { src: interBoldUrl, fontWeight: 700 },
    ],
  });
  registered = true;
}
