import {
  Typography, Stack, Box, Grid,
  Table, TableHead, TableRow, TableCell,
  TableBody, TableContainer, Paper,
} from '@mui/material';
import TrackChangesIcon from '@mui/icons-material/TrackChanges';
import VisibilityIcon from '@mui/icons-material/Visibility';

const advisoryBoard = [
  { name: 'Dr. Diana Monteiro',      role: 'Counseling Psychologist', org: 'The Hyderabad Academy of Psychology' },
  { name: 'Dr. George Reddy',        role: 'Psychiatrist',            org: 'Healthy Brain – The Mind Care Clinic' },
  { name: 'Prof. Laxminarayana',     role: 'Professor',               org: 'Department of Engineering College, Osmania University' },
  { name: 'Dr. Savitha Date Menon',  role: 'Clinical Psychologist',   org: '' },
  { name: 'Dr. Subhakar',            role: 'Director',                org: 'Harrison Assessments India Pvt. Ltd.' },
  { name: 'Mr. Chagla S.A.R',        role: 'Legal Advisor',           org: '' },
  { name: 'Dr. Parathasarthy (Retd)',role: 'Professor',               org: 'St Pius Degree and PG College' },
  { name: 'Prof. Ravinderamurthy',   role: 'HOD',                     org: 'Department of Education, Osmania University' },
  { name: 'Dr. Anupama Anaparti',    role: 'Head',                    org: 'Department of Psychology, Osmania University' },
  { name: 'Dr. Swathi',              role: 'Board of Studies Member', org: 'Osmania University' },
];

export default function About() {
  return (
    <Stack spacing={6}>
      {/* Page Header */}
      <Box
        sx={{
          borderRadius: 4,
          background: 'linear-gradient(135deg, #E8F3F1 0%, #F7F4EE 100%)',
          px: { xs: 3, md: 6 },
          py: { xs: 5, md: 6 },
        }}
      >
        <Typography variant="overline" color="primary" fontWeight={700} letterSpacing={2}>
          Who We Are
        </Typography>
        <Typography variant="h3" gutterBottom sx={{ mt: 0.5 }}>
          About Sahayam
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 680, lineHeight: 1.8 }}>
          Established in February 2010, <strong>Sahayam</strong> is Osmania University's Psychological
          Counseling and Wellness Centre — providing free, confidential mental health support to students,
          faculty, and staff since its founding.
        </Typography>
      </Box>

      {/* About text */}
      <Box>
        <Typography variant="body1" paragraph sx={{ lineHeight: 1.85 }}>
          Sahayam's purpose is to provide personal counseling, outreach, and consultation services that
          promote the psychological, educational, and social well-being of the university community.
          The Centre helps members prepare to become emotionally balanced, productive members of society.
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.85 }}>
          Counseling at Sahayam is <strong>free of charge</strong> for currently admitted students and staff,
          ensuring that mental health support remains accessible, confidential, and stigma-free. Since its
          inception, Sahayam has served as a compassionate and professional support system for those
          navigating personal, academic, and emotional challenges.
        </Typography>
      </Box>

      {/* Mission + Vision cards */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Box
            sx={{
              bgcolor: 'primary.main', color: '#fff',
              borderRadius: 3, p: 4, height: '100%',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <TrackChangesIcon sx={{ fontSize: 28 }} />
              <Typography variant="h5" fontWeight={700}>Our Mission</Typography>
            </Box>
            <Typography variant="body1" sx={{ opacity: 0.9, lineHeight: 1.8 }}>
              To foster a campus culture that values emotional well-being and resilience — empowering
              individuals to manage stress, resolve conflicts, and achieve personal growth through
              accessible, stigma-free counseling.
            </Typography>
          </Box>
        </Grid>
        <Grid item xs={12} md={6}>
          <Box
            sx={{
              bgcolor: 'secondary.main', color: '#fff',
              borderRadius: 3, p: 4, height: '100%',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <VisibilityIcon sx={{ fontSize: 28 }} />
              <Typography variant="h5" fontWeight={700}>Our Vision</Typography>
            </Box>
            <Typography variant="body1" sx={{ opacity: 0.9, lineHeight: 1.8 }}>
              A campus where every member feels safe to seek help — where mental health is understood as
              foundational to learning, growth, and community. Sahayam leads awareness programs in suicide
              prevention, anti-ragging, and stress management across Osmania University.
            </Typography>
          </Box>
        </Grid>
      </Grid>

      {/* Advisory Board */}
      <Box>
        <Typography variant="overline" color="primary" fontWeight={700} letterSpacing={2}>
          Leadership
        </Typography>
        <Typography variant="h4" gutterBottom sx={{ mt: 0.5 }}>
          Advisory Board
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.75 }}>
          Distinguished professionals from psychology, psychiatry, academia, and law who guide Sahayam's mission.
        </Typography>

        <TableContainer
          component={Paper}
          elevation={2}
          sx={{ borderRadius: 3, overflow: 'hidden' }}
        >
          <Table aria-label="Advisory Board">
            <TableHead>
              <TableRow sx={{ bgcolor: '#F0F7F5' }}>
                <TableCell sx={{ fontWeight: 700, color: 'primary.main', fontSize: '0.9rem' }}>Name</TableCell>
                <TableCell sx={{ fontWeight: 700, color: 'primary.main', fontSize: '0.9rem' }}>Role</TableCell>
                <TableCell sx={{ fontWeight: 700, color: 'primary.main', fontSize: '0.9rem' }}>Affiliation</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {advisoryBoard.map((member, idx) => (
                <TableRow
                  key={member.name}
                  sx={{
                    bgcolor: idx % 2 === 0 ? '#fff' : '#FAFAF8',
                    '&:hover': { bgcolor: '#F0F7F5' },
                    transition: 'background 0.15s',
                  }}
                >
                  <TableCell sx={{ fontWeight: 500 }}>{member.name}</TableCell>
                  <TableCell>{member.role}</TableCell>
                  <TableCell color="text.secondary">{member.org || '—'}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Stack>
  );
}
