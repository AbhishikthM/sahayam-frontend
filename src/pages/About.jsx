// --- File: src/pages/About.jsx ---
import {
    Typography,
    Stack,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    TableContainer,
    Paper,
  } from '@mui/material';
  
  const advisoryBoard = [
    { name: 'Dr. Diana Monteiro', role: 'Counseling Psychologist', org: 'The Hyderabad Academy of Psychology' },
    { name: 'Dr. George Reddy', role: 'Psychiatrist', org: 'Healthy Brain – The Mind Care Clinic' },
    { name: 'Prof. Laxminarayana', role: 'Professor', org: 'Department of Engineering College, Osmania University' },
    { name: 'Dr. Savitha Date Menon', role: 'Clinical Psychologist', org: '' },
    { name: 'Dr. Subhakar', role: 'Director', org: 'Harrison Assessments India Pvt. Ltd.' },
    { name: 'Mr. Chagla S.A.R', role: 'Legal Advisor', org: '' },
    { name: 'Dr. Parathasarthy (Retd)', role: 'Professor', org: 'St Pius Degree and PG College' },
    { name: 'Prof. Ravinderamurthy', role: 'HOD', org: 'Department of Education, Osmania University' },
    { name: 'Dr. Anupama Anaparti', role: 'Head', org: 'Department of Psychology, Osmania University' },
    { name: 'Dr. Swathi', role: 'Board of Studies Member', org: 'Osmania University' },
  ];
  
  export default function About() {
    return (
      <Stack spacing={4}>
        {/* Intro */}
        <Stack spacing={2}>
          <Typography variant="h4">About Sahayam</Typography>
          <Typography>
            Established in February 2010, <strong>Sahayam</strong> is Osmania University’s Psychological Counseling and Wellness Centre. Its purpose is to provide personal counseling, outreach, and consultation services to promote the psychological, educational, and social well-being of students, faculty, and staff. The Centre helps members of the university community prepare to become emotionally balanced, productive members of society.
          </Typography>
          <Typography>
            Counseling at Sahayam is free of charge for currently admitted students and staff, ensuring that mental health support remains accessible, confidential, and stigma-free. Since its inception, Sahayam has served as a compassionate and professional support system for those navigating personal, academic, and emotional challenges.
          </Typography>
        </Stack>
  
        {/* Vision */}
        <Stack spacing={2}>
          <Typography variant="h5">Our Vision & Purpose</Typography>
          <Typography>
            Sahayam aims to foster a campus culture that values emotional well-being and resilience. Through counseling, crisis intervention, workshops, and psychological assessments, it seeks to empower individuals to manage stress, resolve conflicts, and achieve personal growth. The centre also plays an important role in training and awareness programs across Osmania University, promoting suicide prevention, anti-ragging, and stress management initiatives.
          </Typography>
        </Stack>
  
        {/* Advisory Board as Table */}
        <Stack spacing={2}>
          <Typography variant="h5">Advisory Board</Typography>
          <Typography color="text.secondary">
            The Advisory Board comprises distinguished professionals from psychology, psychiatry, academia, and law who guide and support Sahayam’s mission.
          </Typography>
  
          <TableContainer
            component={Paper}
            elevation={0}
            sx={{ bgcolor: 'background.paper',  borderRadius: 2, overflowX: 'auto' }}
          >
            <Table aria-label="Advisory Board" size="small" stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700, bgcolor: 'primary.main', color: 'primary.contrastText' }}>
                    Name
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: 'primary.main', color: 'primary.contrastText' }}>
                    Role
                  </TableCell>
                  <TableCell sx={{ fontWeight: 700, bgcolor: 'primary.main', color: 'primary.contrastText' }}>
                    Affiliation
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {advisoryBoard.map((member, idx) => (
                  <TableRow key={member.name} sx={{ '&:nth-of-type(odd)': { bgcolor: 'background.default' } }}>
                    <TableCell>{member.name}</TableCell>
                    <TableCell>{member.role}</TableCell>
                    <TableCell>{member.org || '—'}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Stack>
      </Stack>
    );
  }
  