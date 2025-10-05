// --- File: src/pages/Home.jsx ---
import { Box, Typography, Button, Stack } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: '85vh',
        maxWidth: 1000,
        mx: 'auto',
        my: 4,
        px: 3,
        py: 8,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        borderRadius: 4,
        background: 'linear-gradient(135deg, #e3f2fd, #ffffff)',
        boxShadow: 2,
      }}
    >
      <Typography variant="h3" gutterBottom fontWeight="bold">
        Sahayam
      </Typography>

      <Typography variant="h6" gutterBottom>
        Osmania University’s Psychological Counseling & Wellness Centre
      </Typography>

      <Typography
        variant="body1"
        sx={{
          maxWidth: 700,
          mt: 2,
          mb: 4,
          lineHeight: 1.7,
        }}
      >
        Established in 2010, Sahayam is dedicated to nurturing the emotional and mental well-being
        of the Osmania University community. Mental health is a foundation for learning, growth,
        and connection — a reminder that caring for our minds is as vital as caring for our bodies.
        We provide a space to pause, reflect, and rebuild with professional guidance and compassion.
      </Typography>

      {/* Button Row */}
      <Stack direction="row" spacing={2}>
        <Button variant="contained" color="primary" size="large" onClick={() => navigate('/about')}>
          Learn More
        </Button>
        <Button
          variant="outlined"
          color="primary"
          size="large"
          onClick={() => navigate('/contact')}
        >
          Contact Us
        </Button>
      </Stack>
    </Box>
  );
}
