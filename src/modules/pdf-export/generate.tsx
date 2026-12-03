import type { TemplateEducation, TemplateExperience, TemplateSocialLink } from '@/core/types/template';
import { compressImageToJpeg } from '@/core/utils/imageCompress';

export interface PdfGenerationInput {
  layoutKey: string | null | undefined;
  profile: {
    full_name?: string | null;
    headline?: string | null;
    about?: string | null;
    business_name?: string | null;
    website?: string | null;
    city?: string | null;
    country?: string | null;
    phone?: string | null;
    email?: string | null;
    photo_url?: string | null;
  };
  socialLinks: TemplateSocialLink[];
  education: TemplateEducation[];
  experience: TemplateExperience[];
}

export interface PdfGenerationResult {
  blob: Blob;
  fileName: string;
  sizeKb: number;
}

export async function generateResumePdf(input: PdfGenerationInput): Promise<PdfGenerationResult> {
  const { resolvePdfLayout } = await import('./layouts/registry');
  const { registerPdfFont } = await import('./fonts');
  const { fileNameFor } = await import('./layouts/shared');
  const { renderToStream } = await import('@react-pdf/renderer');

  registerPdfFont();
  const { component: Layout } = resolvePdfLayout(input.layoutKey);

  let photoUrl: string | null = null;
  if (input.profile.photo_url) {
    photoUrl = await compressImageToJpeg(input.profile.photo_url, { size: 150, quality: 0.7 });
  }

  const sortedExperience = [...input.experience].sort((a, b) =>
    (b.start_date ?? '').localeCompare(a.start_date ?? ''),
  );
  const sortedEducation = [...input.education].sort(
    (a, b) => (b.year_of_passing ?? 0) - (a.year_of_passing ?? 0),
  );

  const element = (
    <Layout
      profile={{ ...input.profile, photoUrl }}
      socialLinks={input.socialLinks}
      education={sortedEducation}
      experience={sortedExperience}
      theme={undefined as never}
    />
  );

  const stream = await renderToStream(element);
  const chunks: BlobPart[] = [];
  const reader = (stream as unknown as ReadableStream<Uint8Array>).getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value as BlobPart);
  }
  const blob = new Blob(chunks, { type: 'application/pdf' });
  const fileName = fileNameFor(input.profile.full_name);
  return { blob, fileName, sizeKb: Math.round(blob.size / 1024) };
}
