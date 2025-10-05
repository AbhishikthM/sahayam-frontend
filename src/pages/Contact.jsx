// --- File: src/pages/Contact.jsx ---
import { Box, Card, CardContent, CardHeader, Stack, Typography, Button, Link as MuiLink, Alert, Divider } from '@mui/material';
import RoomIcon from '@mui/icons-material/Room';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CallIcon from '@mui/icons-material/Call';
import EmailIcon from '@mui/icons-material/Email';

export default function Contact() {
  const addressLines = [
    'Sahayam Psychological Counseling & Wellness Centre',
    "University College of Science, Principal’s Office Building",
    'Osmania University, Hyderabad – 500007, India',
  ];

  const googleMapsUrl = 'https://www.google.com/maps/search/?api=1&query=University+College+of+Science+Osmania+University+Hyderabad';
  const orgPhone = '040-27682451';
  const orgEmail = 'sahayamou@gmail.com';

  return (
    <Stack spacing={4}>
      {/* Crisis / Immediate Help */}
      <Alert severity="warning" icon={false} sx={{ bgcolor: 'info.main', color: 'primary.contrastText', fontWeight: 600 }}>
        If you are in immediate danger or considering self-harm, seek urgent help. During centre hours (Mon–Sat, 10:00–16:00), you may call <MuiLink href={`tel:+91408978191578`} underline="hover" color="inherit">+91 89781 91578</MuiLink>. Outside hours, please go to the nearest hospital/doctor.
      </Alert>

      {/* Two side-by-side cards (flex) */}
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} sx={{ alignItems: 'stretch' }}>
        {/* Visit Us Card */}
        <Card elevation={0} sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <CardHeader avatar={<RoomIcon color="secondary" />} title={<Typography variant="h5">Visit Us</Typography>} />
          <CardContent sx={{ flexGrow: 1 }}>
            <Stack spacing={1}>
              {addressLines.map((line) => (
                <Typography key={line}>{line}</Typography>
              ))}
              <Button variant="contained" color="secondary" href={googleMapsUrl} target="_blank" rel="noreferrer" sx={{ mt: 2 }}>
                Open in Google Maps
              </Button>
            </Stack>
            <Box sx={{ mt: 3, borderRadius: 2, overflow: 'hidden', bgcolor: 'background.paper' }}>
              <Box component="iframe"
                title="Sahayam location map"
                src={`https://www.google.com/maps?q=University+College+of+Science+Osmania+University+Hyderabad&output=embed`}
                width="100%"
                height="300"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </Box>
          </CardContent>
        </Card>

        {/* Hours + Contact Card */}
        <Card elevation={0} sx={{ flex: 1 }}>
          <CardHeader avatar={<AccessTimeIcon color="secondary" />} title={<Typography variant="h5">Hours & Contact</Typography>} />
          <CardContent>
            <Typography>Mon–Sat: 10:00 – 16:00</Typography>
            <Typography color="text.secondary">Closed on University holidays</Typography>
            <Divider sx={{ my: 2 }} />
            <Stack spacing={1}>
              <Stack direction="row" spacing={1} alignItems="center">
                <CallIcon color="secondary" />
                <MuiLink href={`tel:+914027682451`}>{orgPhone}</MuiLink>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center">
                <EmailIcon color="secondary" />
                <MuiLink href={`mailto:${orgEmail}`}>{orgEmail}</MuiLink>
              </Stack>
            </Stack>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
              Email and the contact number above are for general queries and appointments during working hours.
              For emergencies, use the crisis guidance above.
            </Typography>
          </CardContent>
        </Card>
      </Stack>

      {/* Structured data for SEO */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'MedicalClinic',
        name: 'Sahayam Psychological Counseling & Wellness Centre',
        telephone: '+91-40-27682451',
        email: orgEmail,
        address: {
          '@type': 'PostalAddress',
          streetAddress: "University College of Science, Principal’s Office Building",
          addressLocality: 'Osmania University',
          addressRegion: 'Hyderabad',
          postalCode: '500007',
          addressCountry: 'IN'
        },
        openingHoursSpecification: [{
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],
          opens: '10:00',
          closes: '16:00'
        }]
      }) }} />
    </Stack>
  );
}
