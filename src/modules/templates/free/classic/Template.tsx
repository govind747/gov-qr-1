import { CalendarDays, Globe2, Mail, MapPin, Phone } from 'lucide-react';
import type { TemplateProps } from '@/core/types/template';
import { buildUrl, type SocialPlatform } from '@/core/utils/social';

function dateLabel(value?: string | null) {
  if (!value) return '';
  return new Date(value).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export default function ClassicTemplate({ profile, socialLinks, education, experience, level }: TemplateProps) {
  const orderedExperience = [...experience].sort((a, b) => (b.start_date ?? '').localeCompare(a.start_date ?? ''));
  const orderedEducation = [...education].sort((a, b) => (b.year_of_passing ?? 0) - (a.year_of_passing ?? 0));
  const compact = level === 'preview';

  return (
    <article className={`overflow-hidden bg-white text-black ${compact ? 'text-[9px]' : ''}`}>
      <header className="bg-black px-6 py-7 text-white sm:px-10">
        <div className="flex items-start gap-5">
          {profile.photo_url ? <img src={profile.photo_url} alt="" className="h-20 w-20 shrink-0 rounded-xl border-4 border-lime-300 object-cover" /> : <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border-4 border-lime-300 bg-lime-300 font-display text-3xl text-black">{profile.full_name?.charAt(0) || 'B'}</div>}
          <div className="min-w-0 pt-1"><p className="text-[10px] font-bold uppercase tracking-[0.25em] text-lime-300">Biodata</p><h1 className="mt-2 font-display text-3xl font-bold leading-none sm:text-4xl">{profile.full_name || 'Your name'}</h1>{profile.headline && <p className="mt-2 text-sm text-white/65">{profile.headline}</p>}</div>
        </div>
      </header>

      <div className="space-y-6 px-6 py-6 sm:px-10">
        {profile.about && <section><h2 className="mb-2 border-b border-black/15 pb-2 font-display text-xs font-bold uppercase tracking-[0.18em]">About</h2><p className="leading-relaxed text-black/65">{profile.about}</p></section>}
        {(profile.phone || profile.email || profile.website || profile.city || profile.country) && <section><h2 className="mb-3 border-b border-black/15 pb-2 font-display text-xs font-bold uppercase tracking-[0.18em]">Contact</h2><div className="grid gap-2 sm:grid-cols-2">
          {profile.phone && <a href={`tel:${profile.phone}`} className="flex items-center gap-2 text-black/65 hover:text-black"><Phone size={14} />{profile.phone}</a>}
          {profile.email && <a href={`mailto:${profile.email}`} className="flex items-center gap-2 text-black/65 hover:text-black"><Mail size={14} />{profile.email}</a>}
          {profile.website && <a href={profile.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-black/65 hover:text-black"><Globe2 size={14} />{profile.website.replace(/^https?:\/\//, '')}</a>}
          {(profile.city || profile.country) && <span className="flex items-center gap-2 text-black/65"><MapPin size={14} />{[profile.city, profile.country].filter(Boolean).join(', ')}</span>}
        </div></section>}
        {socialLinks.length > 0 && <section><h2 className="mb-3 border-b border-black/15 pb-2 font-display text-xs font-bold uppercase tracking-[0.18em]">Links</h2><div className="flex flex-wrap gap-2">{socialLinks.map((link) => <a key={`${link.platform}-${link.handle}`} href={buildUrl(link.platform as SocialPlatform, link.handle)} target="_blank" rel="noopener noreferrer" className="rounded-full border border-black/15 px-3 py-1 text-black/65 hover:border-black">{link.platform} · {link.handle}</a>)}</div></section>}
        {orderedExperience.length > 0 && <section><h2 className="mb-4 border-b border-black/15 pb-2 font-display text-xs font-bold uppercase tracking-[0.18em]">Work experience</h2><div className="space-y-5">{orderedExperience.map((item, index) => <div key={`${item.company}-${item.role}-${index}`} className="relative border-l-2 border-lime-400 pl-4"><p className="font-semibold">{item.role}</p><p className="text-black/65">{item.company}{item.location ? ` · ${item.location}` : ''}</p><p className="mt-1 flex items-center gap-1 text-xs text-black/40"><CalendarDays size={12} />{dateLabel(item.start_date)} – {item.is_current ? 'Present' : dateLabel(item.end_date)}</p>{item.description && <p className="mt-2 leading-relaxed text-black/60">{item.description}</p>}</div>)}</div></section>}
        {orderedEducation.length > 0 && <section><h2 className="mb-4 border-b border-black/15 pb-2 font-display text-xs font-bold uppercase tracking-[0.18em]">Education</h2><div className="space-y-5">{orderedEducation.map((item, index) => <div key={`${item.institution}-${item.level}-${index}`} className="relative border-l-2 border-lime-400 pl-4"><p className="font-semibold">{item.level}{item.field_of_study ? ` · ${item.field_of_study}` : ''}</p><p className="text-black/65">{item.institution}</p><p className="text-xs text-black/40">{item.year_of_passing || ''}{item.grade_or_percentage ? ` · ${item.grade_or_percentage}` : ''}</p></div>)}</div></section>}
      </div>
    </article>
  );
}
