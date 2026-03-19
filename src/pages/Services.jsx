import { Typography, Stack, Box, Grid } from '@mui/material';
import PsychologyIcon from '@mui/icons-material/Psychology';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import TransferWithinAStationIcon from '@mui/icons-material/TransferWithinAStation';
import GroupsIcon from '@mui/icons-material/Groups';
import LockIcon from '@mui/icons-material/Lock';

const sections = [
  {
    title: 'Clinical Services',
    icon: <PsychologyIcon sx={{ fontSize: 36 }} />,
    color: '#3D7A6B',
    image: '/images/clinical-services.png',
    content: [
      {
        subtitle: 'Individual Counseling',
        text: 'Designed to help you address your concerns, make better decisions, learn effective coping strategies, and improve your awareness of your thoughts, feelings, and actions. You may also examine beliefs and ways of thinking, reflect on behavioral patterns, and increase personal confidence.',
      },
      {
        subtitle: 'Group Counseling',
        text: 'A treatment modality for 4 or more individuals who meet on a predetermined basis, with 1 or more counselors, for the purpose of achieving mental health-related goals.',
      },
      {
        subtitle: 'Psychological Assessment',
        text: 'An effort to understand the individual in terms of both current functioning and functioning prior to the problem that brought them in. Assessments are conducted as needed and feedback is provided. Counseling is typically short-term (about 6–10 sessions); longer-term support is available when needed.',
      },
    ],
  },
  {
    title: 'Crisis Intervention',
    icon: <HealthAndSafetyIcon sx={{ fontSize: 36 }} />,
    color: '#C4956A',
    image: '/images/crisis-intervention.png',
    content: [
      {
        subtitle: '',
        text: 'Crisis Intervention is an intensive, short-term way to help people cope with and overcome serious personal crises. Sahayam is available to university staff and students to help them cope with any mental health crises that occur within the campus community.',
      },
      {
        subtitle: '',
        text: 'The counselor is primarily concerned about your safety and well-being — and may ask about thoughts of self-harm, daily functioning, and substance use. When necessary, your counselor may help arrange admission to an appropriate facility and stay in touch during your recovery.',
      },
    ],
  },
  {
    title: 'Referrals to On-Campus or Off-Campus Services',
    icon: <TransferWithinAStationIcon sx={{ fontSize: 36 }} />,
    color: '#7BAAA8',
    image: '/images/referrals.png',
    content: [
      {
        subtitle: '',
        text: 'Staff members at the Counseling Center are knowledgeable about resources available to students both on-campus and within the community. If we are not able to meet your needs, or if you would rather see someone outside of the Counseling Center, we can help by making an appropriate referral.',
      },
    ],
  },
  {
    title: 'Training & Workshops',
    icon: <GroupsIcon sx={{ fontSize: 36 }} />,
    color: '#5A9E7C',
    image: '/images/training-workshops.png',
    content: [
      {
        subtitle: '',
        text: 'Sahayam staff conduct training programs to increase awareness on preventing suicides and anti-ragging — one-hour modules presented to staff and students to help them recognize warning signs. Programs on stress management and preventing anxiety are also offered.',
      },
      {
        subtitle: '',
        text: 'If you would like us to conduct a workshop in your college or department, please contact us at sahayamou@gmail.com.',
      },
    ],
  },
  {
    title: 'Confidentiality',
    icon: <LockIcon sx={{ fontSize: 36 }} />,
    color: '#6B7FA6',
    image: '/images/confidentiality.png',
    content: [
      {
        subtitle: '',
        text: "The Counseling Center respects your right to confidentiality. Our records are open only to authorized Center staff and are not shared with any other university department. No information — including that you've made an appointment — is shared with anyone without your written consent.",
      },
      {
        subtitle: 'Exceptions',
        text: 'We are ethically obligated to act if you disclose an intent to harm yourself or someone else, or if there is current child abuse or neglect. Even under these circumstances, we share only the information necessary to keep you safe.',
      },
    ],
  },
];

export default function Services() {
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
          What We Provide
        </Typography>
        <Typography variant="h3" gutterBottom sx={{ mt: 0.5 }}>
          Our Services
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 680, lineHeight: 1.8 }}>
          When you come in for your first appointment, you'll complete a short intake form and meet a counselor
          who will help you address any immediate needs and decide the best path forward. All services are{' '}
          <strong>free of charge</strong> for currently admitted students.
        </Typography>
      </Box>

      {/* Service cards */}
      {sections.map((section, index) => {
        const isEven = index % 2 === 0;
        return (
          <Box
            key={section.title}
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: isEven ? 'row' : 'row-reverse' },
              gap: { xs: 3, md: 5 },
              alignItems: 'flex-start',
            }}
          >
            {/* Image column */}
            <Box
              sx={{
                flexShrink: 0,
                width: { xs: '100%', md: 220 },
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 2,
              }}
            >
              <Box
                sx={{
                  width: 72, height: 72, borderRadius: 3,
                  bgcolor: `${section.color}18`,
                  color: section.color,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {section.icon}
              </Box>
              <Box
                component="img"
                src={section.image}
                alt={section.title}
                sx={{
                  width: '100%',
                  maxWidth: 200,
                  height: 160,
                  objectFit: 'contain',
                  borderRadius: 3,
                  display: { xs: 'none', md: 'block' },
                }}
              />
            </Box>

            {/* Text column */}
            <Box sx={{ flex: 1, bgcolor: 'background.paper', borderRadius: 3, boxShadow: 2, overflow: 'hidden' }}>
              {/* Colored header bar */}
              <Box sx={{ bgcolor: section.color, px: 3, py: 2 }}>
                <Typography variant="h5" fontWeight={700} sx={{ color: '#fff' }}>
                  {section.title}
                </Typography>
              </Box>
              <Box sx={{ p: 3 }}>
                <Stack spacing={2}>
                  {section.content.map((block, i) => (
                    <Box key={i}>
                      {block.subtitle && (
                        <Typography variant="subtitle1" fontWeight={700} color="primary" gutterBottom>
                          {block.subtitle}
                        </Typography>
                      )}
                      <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                        {block.text}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              </Box>
            </Box>
          </Box>
        );
      })}
    </Stack>
  );
}
