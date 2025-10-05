// --- File: src/pages/Team.jsx ---
import { Stack, Typography, Card, CardContent, Box, Avatar, Link as MuiLink } from '@mui/material';

const members = [
  {
    name: 'Prof. C. Beena Chintalapuri',
    role: 'Coordinator',
    image: '', // optional: /images/team/beena.jpg
    phone: '91 9849065971',
    bio: `She has a  PhD in Psychology Retired from Osmania University, having worked for more two decades teaching Psychology in the Osmania University, was Head of the 
Department, Board of Studies Chairperson.

She has held positions as Registrar of the University, Director for Indian Council and Research – Southern Regional Centre, Osmania University, Dean Faculty of Social Sciences, Satavahana University, Telengana State. Faculty Incharge Saksham (GFATM R-7) Counselor Training Centre OUCIP, OU. Deputy Director, Academic Staff College, Osmnia University.

She is also the Nodal Officer for the Prison Department, Telengana State.  The Founder of Sahayam Psychological Counseling Centre and Coordinates all the activities of Sahayam, Osmania University, Hyderabad.

Prof Beena is a winner of Ashoka Fellowship award conferred on social entreprenuers who make innovations to transform society. She is now the Director for Sahayam and facilitates all the activites of the centre.`,
  },
  {
    name: 'Dr. Genevive Angela David',
    role: 'Counselor',
    image: '', // optional: /images/team/angela.jpg
    phone: '91 8978191578',
    bio: `She has done her PhD in Sociology and has studied M.A History, M.A Sociology Msc Psychology & MA Philosophy. Certified in PMHC Pastoral Ministry in Health Care, Hospital based Counseling from St John’s Medical College Hospital, Bangalore. A certified Master Trainer in HIV AIDS and was a Supportive Supervisor for ICTC (Integrated Counseling Testing Centre) allotted centers. She has certification in YOGA& Diploma in Nutrition and Health Education.  Working full time as a Psychological Consultant at Sahayam since 2011 addressing general psychological issues of the campus community.

She is highly skilled, compassionate, empathetic and solution oriented professional dedicated to providing exceptional care and implement effective plan for adolescent, young adult and women experiencing any mental/emotional health issue. Over 25 years of practical counseling experience in addressing relevant issues such as Child rights, HIV&AIDs, Substance Abuse and Domestic Violence.`,
  },
  {
    name: 'Dr. Cynthia Douglas',
    role: 'Counselor',
    image: '', // optional: /images/team/cynthia.jpg
    phone: '91 9014238697',
    bio: `Dr G. Cynthia Douglas (M.A., M.Phil., (Ph. D)) is Asst. Prfofessor (c) with the Department of Psychology, University College of Arts and Social Sciences, Osmania University. With a PG Certificate in Psychological Counseling from CCC, Vellore in 2007, Diploma in Criminal Justice and Forensic Sciences from CDVL-HCU, Training in HIV Counseling from Saksham- OU, Harrison Assessments International and her recent Training in Trauma Awareness and Resilience from USA, she with an experience of over 13 years has been extending Counseling and support services as required from 2013 at Sahayam, OU Psychological Counseling Centre.`,
  },
  {
    name: 'Mr. G. Dayakar',
    role: 'Office Assistant',
    image: '', // optional: /images/team/dayakar.jpg
    phone: '91 9985003086',
    bio: `Mr. Gundamalla Dayakar MA Sociology, MA Philosphy and Bachelor of Education. He is the Office Assistant for Sahayam and coordinates all the administrative related duties of office maintainance inclusive of registers for incoming and outgoing letters, Attendance, stock and of the front desk enabling the clients to follow the process of filling up the registration forms and follow up. He also takes charge of all financial processes and banking related work.`,
  },
];

function InitialsAvatar({ name }) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
  return (
    <Avatar sx={{ width: 96, height: 96, bgcolor: 'primary.main', color: 'primary.contrastText' }}>
      {initials}
    </Avatar>
  );
}

export default function Team() {
  return (
    <Stack spacing={4}>
      <Typography variant="h4">Team Sahayam</Typography>

      {/* One card per row, stacked vertically */}
      <Stack spacing={3}>
        {members.map((m, idx) => {
          const isEven = idx % 2 === 0; // alternate accent + alignment (like Services)
          return (
            <Card
              key={m.name}
              elevation={0}
              sx={{
                borderLeft: isEven ? '5px solid #4DA1A9' : 'none',
                borderRight: !isEven ? '5px solid #4DA1A9' : 'none',
                bgcolor: 'background.paper',
                px: 3,
                py: 2,
              }}
            >
              <CardContent>
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: isEven ? 'row' : 'row-reverse',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 3,
                    flexWrap: { xs: 'wrap', md: 'nowrap' },
                  }}
                >
                  {/* Photo/Avatar — 25% width */}
                  <Box
                    sx={{
                      flexBasis: { xs: '100%', md: '25%' },
                      maxWidth: { xs: '100%', md: '25%' },
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {m.image ? (
                      <Box
                        component="img"
                        src={m.image}
                        alt={m.name}
                        sx={{
                          width: '100%',
                          maxWidth: 220,
                          height: 'auto',
                          objectFit: 'contain',
                          borderRadius: 2,
                        }}
                      />
                    ) : (
                      <InitialsAvatar name={m.name} />
                    )}
                  </Box>

                  {/* Text — 75% width */}
                  <Box
                    sx={{
                      flexBasis: { xs: '100%', md: '75%' },
                      maxWidth: { xs: '100%', md: '75%' },
                      textAlign: 'left' ,
                      alignSelf: 'center',
                    }}
                  >
                    <Typography variant="h5" gutterBottom>
                      {m.name}
                    </Typography>
                    <Typography variant="subtitle1" color="text.secondary" gutterBottom>
                      {m.role}
                    </Typography>

                    {/* Verbatim bio */}
                    <Typography paragraph sx={{ whiteSpace: 'pre-line' }}>
                      {m.bio}
                    </Typography>

                    {/* Phone (from brochure) */}
                    {m.phone && (
                      <Typography sx={{ mt: 1 }}>
                        <MuiLink href={`tel:${m.phone.replace(/[^\d+]/g, '')}`} underline="hover">
                          {m.phone}
                        </MuiLink>
                      </Typography>
                    )}
                  </Box>
                </Box>
              </CardContent>
            </Card>
          );
        })}
      </Stack>
    </Stack>
  );
}
