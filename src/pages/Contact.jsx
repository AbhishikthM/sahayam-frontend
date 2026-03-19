import {
  Box, Stack, Typography, Button, Link as MuiLink, Divider,
} from '@mui/material';
import CallIcon from '@mui/icons-material/Call';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';

const orgPhone = '040-27682451';
const orgEmail = 'sahayamou@gmail.com';
const googleMapsUrl =
  'https://www.google.com/maps/search/?api=1&query=University+College+of+Science+Osmania+University+Hyderabad';

const addressLines = [
  'Sahayam Psychological Counseling & Wellness Centre',
  "University College of Science, Principal's Office Building",
  'Osmania University, Hyderabad – 500007, India',
];

export default function Contact() {
  return (
    <Stack spacing={5}>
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
          Reach Out
        </Typography>
        <Typography variant="h3" gutterBottom sx={{ mt: 0.5 }}>
          Contact Us
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, lineHeight: 1.8 }}>
          We're here for you. Whether you want to book an appointment, ask a question, or just need someone to talk to — don't hesitate to get in touch.
        </Typography>
      </Box>

      {/* Crisis Banner */}
      <Box
        sx={{
          bgcolor: '#3D7A6B',
          borderRadius: 3,
          px: { xs: 3, md: 4 },
          py: 3,
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { sm: 'center' },
          gap: 2,
        }}
      >
        <Box sx={{
          bgcolor: 'rgba(255,255,255,0.15)', borderRadius: '50%',
          width: 48, height: 48, display: 'flex', alignItems: 'center',
          justifyContent: 'center', flexShrink: 0,
        }}>
          <WarningAmberIcon sx={{ color: '#fff', fontSize: 24 }} />
        </Box>
        <Box sx={{ flex: 1 }}>
          <Typography variant="subtitle1" fontWeight={700} sx={{ color: '#fff' }}>
            In immediate distress or considering self-harm?
          </Typography>
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)' }}>
            During centre hours (Mon–Sat, 10:00–16:00) call us immediately. Outside hours, please go to the nearest hospital or doctor.
          </Typography>
        </Box>
        <Button
          component="a"
          href="tel:+918978191578"
          variant="contained"
          sx={{
            bgcolor: '#fff',
            color: '#3D7A6B',
            fontWeight: 700,
            whiteSpace: 'nowrap',
            flexShrink: 0,
            '&:hover': { bgcolor: '#f0f0f0' },
          }}
          startIcon={<CallIcon />}
        >
          +91 89781 91578
        </Button>
      </Box>

      {/* Two column: Visit + Hours */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: 3,
        }}
      >
        {/* Visit Us */}
        <Box sx={{ bgcolor: 'background.paper', borderRadius: 3, boxShadow: 2, overflow: 'hidden' }}>
          <Box sx={{ bgcolor: '#F0F7F5', px: 3, py: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <LocationOnIcon sx={{ color: 'primary.main' }} />
            <Typography variant="h6" fontWeight={700} color="primary.main">Visit Us</Typography>
          </Box>
          <Box sx={{ p: 3 }}>
            <Stack spacing={0.5} sx={{ mb: 2 }}>
              {addressLines.map((line) => (
                <Typography key={line} variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                  {line}
                </Typography>
              ))}
            </Stack>
            <Button
              href={googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              variant="outlined"
              color="primary"
              startIcon={<LocationOnIcon />}
              size="small"
            >
              Open in Google Maps
            </Button>
            <Box sx={{ mt: 3, borderRadius: 2, overflow: 'hidden' }}>
              <Box
                component="iframe"
                title="Sahayam location map"
                src="https://www.google.com/maps?q=University+College+of+Science+Osmania+University+Hyderabad&output=embed"
                width="100%"
                height="240"
                sx={{ border: 0, display: 'block' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Box>
          </Box>
        </Box>

        {/* Hours & Contact */}
        <Box sx={{ bgcolor: 'background.paper', borderRadius: 3, boxShadow: 2, overflow: 'hidden' }}>
          <Box sx={{ bgcolor: '#FDF3E9', px: 3, py: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <AccessTimeIcon sx={{ color: 'secondary.main' }} />
            <Typography variant="h6" fontWeight={700} color="secondary.main">Hours & Contact</Typography>
          </Box>
          <Box sx={{ p: 3 }}>
            <Box sx={{ bgcolor: '#F0F7F5', borderRadius: 2, px: 3, py: 2, mb: 3 }}>
              <Typography variant="overline" color="primary" fontWeight={700} letterSpacing={1.5} display="block">
                Opening Hours
              </Typography>
              <Typography variant="h5" fontWeight={700} color="primary.main">
                Mon – Sat
              </Typography>
              <Typography variant="h6" color="primary.main">
                10:00 – 16:00
              </Typography>
              <Typography variant="caption" color="text.secondary">
                Closed on University holidays
              </Typography>
            </Box>

            <Divider sx={{ mb: 3 }} />

            <Stack spacing={2.5}>
              <Stack direction="row" spacing={2} alignItems="center">
                <Box sx={{
                  bgcolor: '#F0F7F5', borderRadius: 2,
                  width: 40, height: 40, display: 'flex',
                  alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <CallIcon sx={{ color: 'primary.main', fontSize: 20 }} />
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary" display="block">Phone</Typography>
                  <MuiLink href={`tel:+914027682451`} underline="hover" color="primary" fontWeight={600}>
                    {orgPhone}
                  </MuiLink>
                </Box>
              </Stack>

              <Stack direction="row" spacing={2} alignItems="center">
                <Box sx={{
                  bgcolor: '#FDF3E9', borderRadius: 2,
                  width: 40, height: 40, display: 'flex',
                  alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <EmailIcon sx={{ color: 'secondary.main', fontSize: 20 }} />
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary" display="block">Email</Typography>
                  <MuiLink href={`mailto:${orgEmail}`} underline="hover" color="secondary" fontWeight={600}>
                    {orgEmail}
                  </MuiLink>
                </Box>
              </Stack>
            </Stack>

            <Typography variant="body2" color="text.secondary" sx={{ mt: 3, lineHeight: 1.7 }}>
              Phone and email are for general queries and appointments during working hours.
              For emergencies, use the crisis line above.
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Structured data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'MedicalClinic',
            name: 'Sahayam Psychological Counseling & Wellness Centre',
            telephone: '+91-40-27682451',
            email: orgEmail,
            address: {
              '@type': 'PostalAddress',
              streetAddress: "University College of Science, Principal's Office Building",
              addressLocality: 'Osmania University',
              addressRegion: 'Hyderabad',
              postalCode: '500007',
              addressCountry: 'IN',
            },
            openingHoursSpecification: [
              {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
                opens: '10:00',
                closes: '16:00',
              },
            ],
          }),
        }}
      />
    </Stack>
  );
}
