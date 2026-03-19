import { Box, Typography, Button, Stack, Chip } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PsychologyIcon from '@mui/icons-material/Psychology';
import GroupsIcon from '@mui/icons-material/Groups';
import LockIcon from '@mui/icons-material/Lock';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import SchoolIcon from '@mui/icons-material/School';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const features = [
  {
    icon: <PsychologyIcon sx={{ fontSize: 32, color: 'primary.main' }} />,
    title: 'Individual & Group Counseling',
    desc: 'One-on-one and group sessions to help you work through personal, academic, and emotional challenges.',
  },
  {
    icon: <HealthAndSafetyIcon sx={{ fontSize: 32, color: 'secondary.main' }} />,
    title: 'Crisis Intervention',
    desc: 'Immediate, short-term support for students and staff navigating serious mental health crises.',
  },
  {
    icon: <GroupsIcon sx={{ fontSize: 32, color: 'info.main' }} />,
    title: 'Workshops & Training',
    desc: 'Awareness programs on stress management, suicide prevention, and anti-ragging for the campus community.',
  },
  {
    icon: <LockIcon sx={{ fontSize: 32, color: 'primary.main' }} />,
    title: 'Completely Confidential',
    desc: 'Your privacy is protected. No information is shared with any university department without your consent.',
  },
];

const stats = [
  { value: '2010', label: 'Established' },
  { value: 'Free', label: 'For all OU students & staff' },
  { value: '100%', label: 'Confidential' },
  { value: 'Mon – Sat', label: '10:00 – 16:00' },
];

export default function Home() {
  const navigate = useNavigate();

  return (
    <Box>
      {/* ── Hero ── */}
      <Box
        sx={{
          borderRadius: 4,
          background: 'linear-gradient(135deg, #E8F3F1 0%, #F7F4EE 60%, #FDF3E9 100%)',
          px: { xs: 3, md: 8 },
          py: { xs: 7, md: 10 },
          mb: 6,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Decorative blobs */}
        <Box sx={{
          position: 'absolute', top: -60, right: -60,
          width: 280, height: 280, borderRadius: '50%',
          bgcolor: 'rgba(61,122,107,0.07)', pointerEvents: 'none',
        }} />
        <Box sx={{
          position: 'absolute', bottom: -40, left: -40,
          width: 200, height: 200, borderRadius: '50%',
          bgcolor: 'rgba(196,149,106,0.09)', pointerEvents: 'none',
        }} />

        <Box sx={{ maxWidth: 680, position: 'relative' }}>
          <Chip
            icon={<FavoriteIcon sx={{ fontSize: '14px !important' }} />}
            label="You are not alone"
            size="small"
            sx={{ bgcolor: 'rgba(61,122,107,0.12)', color: 'primary.main', fontWeight: 600, mb: 3 }}
          />
          <Typography variant="h2" gutterBottom sx={{ fontSize: { xs: '2.2rem', md: '3rem' } }}>
            A safe space to{' '}
            <Box component="span" sx={{ color: 'primary.main' }}>heal</Box>,{' '}
            <Box component="span" sx={{ color: 'secondary.main' }}>grow</Box>, and{' '}
            <Box component="span" sx={{ color: 'primary.main' }}>connect</Box>.
          </Typography>
          <Typography variant="h6" color="text.secondary" fontWeight={400} sx={{ mb: 4, lineHeight: 1.7 }}>
            Sahayam is Osmania University's free, confidential Psychological Counseling & Wellness Centre —
            here for every student and staff member since 2010.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button
              variant="contained"
              color="primary"
              size="large"
              endIcon={<ArrowForwardIcon />}
              onClick={() => navigate('/services')}
            >
              Explore Our Services
            </Button>
            <Button
              variant="outlined"
              color="primary"
              size="large"
              onClick={() => navigate('/contact')}
            >
              Get in Touch
            </Button>
          </Stack>
        </Box>
      </Box>

      {/* ── Stats strip ── */}
      <Box
        sx={{
          bgcolor: 'primary.main', borderRadius: 4,
          px: { xs: 3, md: 6 }, py: 3, mb: 6,
        }}
      >
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 2, textAlign: 'center',
          '@media (min-width: 900px)': { gridTemplateColumns: 'repeat(4, 1fr)' } }}>
          {stats.map((s) => (
            <Box key={s.label}>
              <Typography variant="h5" fontWeight={700} sx={{ color: '#fff' }}>
                {s.value}
              </Typography>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.75)' }}>
                {s.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* ── What We Offer ── */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="overline" color="primary" fontWeight={700} letterSpacing={2}>
          What We Offer
        </Typography>
        <Typography variant="h4" gutterBottom sx={{ mt: 0.5 }}>
          Support tailored to your needs
        </Typography>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
            gap: 3,
            mt: 1,
          }}
        >
          {features.map((f) => (
            <Box
              key={f.title}
              sx={{
                bgcolor: 'background.paper',
                borderRadius: 3,
                p: 3,
                height: 200,
                boxShadow: 2,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-start',
                transition: 'transform 0.2s, box-shadow 0.2s',
                '&:hover': { transform: 'translateY(-4px)', boxShadow: 4 },
              }}
            >
              <Box sx={{ mb: 1.5 }}>{f.icon}</Box>
              <Typography variant="h6" gutterBottom>{f.title}</Typography>
              <Typography variant="body2" color="text.secondary">{f.desc}</Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* ── You Are Not Alone ── */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #3D7A6B, #4E8F7E)',
          borderRadius: 4,
          px: { xs: 4, md: 8 },
          py: { xs: 5, md: 7 },
          mb: 6,
          textAlign: 'center',
          color: '#fff',
        }}
      >
        <SchoolIcon sx={{ fontSize: 40, opacity: 0.7, mb: 2 }} />
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Reaching out is a sign of strength.
        </Typography>
        <Typography variant="body1" sx={{ opacity: 0.9, maxWidth: 560, mx: 'auto', mb: 4, lineHeight: 1.8 }}>
          Whether you're navigating stress, grief, relationships, or just feel like something's not right —
          our counselors are here to listen without judgement.
        </Typography>
        <Button
          variant="contained"
          size="large"
          onClick={() => navigate('/contact')}
          sx={{ bgcolor: '#fff', color: 'primary.main', '&:hover': { bgcolor: '#f0f0f0' } }}
        >
          Talk to Us
        </Button>
      </Box>

      {/* ── Ready to talk CTA ── */}
      <Box
        sx={{
          bgcolor: 'background.paper', borderRadius: 4, boxShadow: 2,
          px: { xs: 4, md: 8 }, py: { xs: 4, md: 5 },
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 3,
        }}
      >
        <Box>
          <Typography variant="h5" fontWeight={700} gutterBottom>
            Want to learn more about us?
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Read about our story, our team, and the advisory board behind Sahayam.
          </Typography>
        </Box>
        <Button
          variant="contained"
          size="large"
          endIcon={<ArrowForwardIcon />}
          onClick={() => navigate('/about')}
          sx={{ whiteSpace: 'nowrap', flexShrink: 0 }}
        >
          About Sahayam
        </Button>
      </Box>
    </Box>
  );
}
