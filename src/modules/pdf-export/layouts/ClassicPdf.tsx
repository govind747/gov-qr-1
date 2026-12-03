import { Document, Page, Text, View, Image, StyleSheet } from '@react-pdf/renderer';
import type { PdfLayoutProps } from './parts';
import { ContactRow, EducationList, ExperienceList, PdfFooter, PdfSection, SocialLinksRow, buildSharedStyles } from './parts';
import { truncate } from './shared';

const theme: PdfLayoutProps['theme'] = {
  accent: '#1a1a1a',
  headerBg: '#0d0d0d',
  headerText: '#ffffff',
  bodyText: '#111111',
  mutedText: '#555555',
  divider: '#dddddd',
  sectionTitleSize: 10,
  nameSize: 22,
};

const styles = StyleSheet.create({
  ...buildSharedStyles(theme),
  header: {
    backgroundColor: theme.headerBg,
    color: theme.headerText,
    padding: 28,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 18,
  },
  photo: { width: 64, height: 64, borderRadius: 8 },
  initials: {
    width: 64,
    height: 64,
    borderRadius: 8,
    backgroundColor: '#c9f03d',
    color: '#0d0d0d',
    fontFamily: 'Inter',
    fontWeight: 700,
    fontSize: 26,
    textAlign: 'center',
    paddingTop: 16,
  },
  name: { fontFamily: 'Inter', fontWeight: 700, fontSize: theme.nameSize, color: theme.headerText },
  headline: { fontSize: 10.5, color: '#bbbbbb', marginTop: 3 },
  divider: { borderBottomWidth: 1, borderBottomColor: theme.divider, marginHorizontal: 32, marginTop: 2 },
});

export default function ClassicPdfLayout({ profile, socialLinks, education, experience }: PdfLayoutProps) {
  const initial = profile.full_name?.charAt(0).toUpperCase() || 'B';

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header} fixed>
          {profile.photoUrl ? (
            <Image style={styles.photo} src={profile.photoUrl} />
          ) : (
            <Text style={styles.initials}>{initial}</Text>
          )}
          <View>
            <Text style={styles.name}>{profile.full_name || 'Your name'}</Text>
            {profile.headline ? <Text style={styles.headline}>{profile.headline}</Text> : null}
          </View>
        </View>

        <PdfSection title="Contact" styles={styles}>
          <ContactRow profile={profile} styles={styles} />
          <SocialLinksRow socialLinks={socialLinks} styles={styles} />
        </PdfSection>
        <View style={styles.divider} />

        {profile.about ? (
          <>
            <PdfSection title="About" styles={styles}>
              <Text style={styles.itemDescription}>{truncate(profile.about)}</Text>
            </PdfSection>
            <View style={styles.divider} />
          </>
        ) : null}

        {experience.length > 0 ? (
          <>
            <PdfSection title="Work experience" styles={styles}>
              <ExperienceList experience={experience} styles={styles} />
            </PdfSection>
            <View style={styles.divider} />
          </>
        ) : null}

        {education.length > 0 ? (
          <PdfSection title="Education" styles={styles}>
            <EducationList education={education} styles={styles} />
          </PdfSection>
        ) : null}

        <PdfFooter styles={styles} page={1} />
      </Page>
    </Document>
  );
}
