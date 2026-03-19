import { Stack, Typography, Box, Avatar, Chip, Link as MuiLink } from '@mui/material';
import CallIcon from '@mui/icons-material/Call';

const members = [
  {
    name: 'Prof. C. Beena Chintalapuri',
    role: 'Coordinator & Director',
    phone: '91 9849065971',
    color: '#3D7A6B',
    bio: `Prof. Beena holds a PhD in Psychology and retired from Osmania University after more than two decades of teaching. She has served as Head of Department, Board of Studies Chairperson, Registrar of the University, Director for Indian Council and Research – Southern Regional Centre, Dean of Faculty of Social Sciences at Satavahana University, and Deputy Director of the Academic Staff College.

She is the Founder of Sahayam Psychological Counseling Centre and coordinates all its activities. Prof. Beena is also a recipient of the prestigious Ashoka Fellowship, conferred on social entrepreneurs who make transformative innovations in society. She currently serves as Director for Sahayam, facilitating all activities of the centre.`,
  },
  {
    name: 'Dr. Genevive Angela David',
    role: 'Counselor',
    phone: '91 8978191578',
    color: '#C4956A',
    bio: `Dr. Angela holds a PhD in Sociology along with degrees in History, Sociology, Psychology, and Philosophy. She is certified in Pastoral Ministry in Health Care from St John's Medical College Hospital, Bangalore, and is a certified Master Trainer in HIV AIDS. She holds a certification in Yoga and a Diploma in Nutrition and Health Education.

Working full-time as a Psychological Consultant at Sahayam since 2011, she is a highly skilled, compassionate, and solution-oriented professional with over 25 years of counseling experience — addressing issues including Child Rights, HIV & AIDS, Substance Abuse, and Domestic Violence.`,
  },
  {
    name: 'Dr. Cynthia Douglas',
    role: 'Counselor',
    phone: '91 9014238697',
    color: '#7BAAA8',
    bio: `Dr. Cynthia Douglas (M.A., M.Phil., Ph.D) is an Assistant Professor with the Department of Psychology, University College of Arts and Social Sciences, Osmania University. She holds a PG Certificate in Psychological Counseling from CCC Vellore, a Diploma in Criminal Justice and Forensic Sciences, and certifications in HIV Counseling and Trauma Awareness and Resilience.

With over 13 years of experience, she has been providing counseling and support services at Sahayam since 2013.`,
  },
  {
    name: 'Mr. G. Dayakar',
    role: 'Office Assistant',
    phone: '91 9985003086',
    color: '#5A7184',
    bio: `Mr. Gundamalla Dayakar holds an MA in Sociology, MA in Philosophy, and a Bachelor of Education. As the Office Assistant for Sahayam, he coordinates all administrative duties including records management, attendance, stock, and front-desk operations — helping clients with registration and follow-up processes. He also manages all financial and banking-related work for the centre.`,
  },
];

function MemberAvatar({ name, color }) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  return (
    <Avatar
      sx={{
        width: 100, height: 100,
        bgcolor: color,
        color: '#fff',
        fontSize: '2rem',
        fontWeight: 700,
        boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
        border: '4px solid #fff',
      }}
    >
      {initials}
    </Avatar>
  );
}

export default function Team() {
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
          The People Behind Sahayam
        </Typography>
        <Typography variant="h3" gutterBottom sx={{ mt: 0.5 }}>
          Team Sahayam
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, lineHeight: 1.8 }}>
          Our team of experienced psychologists, counselors, and support staff are dedicated to your well-being — providing compassionate, professional care.
        </Typography>
      </Box>

      {/* Team Cards */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: 3,
        }}
      >
        {members.map((m) => (
          <Box
            key={m.name}
            sx={{
              bgcolor: 'background.paper',
              borderRadius: 3,
              boxShadow: 2,
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              transition: 'box-shadow 0.2s, transform 0.2s',
              '&:hover': { boxShadow: 4, transform: 'translateY(-2px)' },
            }}
          >
            {/* Colored top band */}
            <Box sx={{ bgcolor: m.color, height: 8 }} />

            <Box sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
              {/* Avatar + name row */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <MemberAvatar name={m.name} color={m.color} />
                <Box>
                  <Typography variant="h6" fontWeight={700} lineHeight={1.2}>
                    {m.name}
                  </Typography>
                  <Chip
                    label={m.role}
                    size="small"
                    sx={{
                      mt: 0.75,
                      bgcolor: `${m.color}18`,
                      color: m.color,
                      fontWeight: 600,
                      fontSize: '0.75rem',
                    }}
                  />
                </Box>
              </Box>

              {/* Bio */}
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ whiteSpace: 'pre-line', lineHeight: 1.75 }}
              >
                {m.bio}
              </Typography>

              {/* Phone */}
              {m.phone && (
                <Box
                  component={MuiLink}
                  href={`tel:${m.phone.replace(/[^\d+]/g, '')}`}
                  underline="none"
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 1,
                    mt: 'auto',
                    px: 2,
                    py: 1,
                    borderRadius: 50,
                    bgcolor: `${m.color}14`,
                    color: m.color,
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    width: 'fit-content',
                    transition: 'bgcolor 0.15s',
                    '&:hover': { bgcolor: `${m.color}28` },
                  }}
                >
                  <CallIcon sx={{ fontSize: 16 }} />
                  {m.phone}
                </Box>
              )}
            </Box>
          </Box>
        ))}
      </Box>
    </Stack>
  );
}
