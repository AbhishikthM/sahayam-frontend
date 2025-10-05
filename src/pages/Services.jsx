// --- File: src/pages/Services.jsx ---
import { Typography, Stack, Card, CardContent, Box } from '@mui/material';

export default function Services() {
  const sections = [
    {
      title: 'CLINICAL SERVICES',
      image: '/images/clinical-services.png',
      content: `Our clinical services typically involve individual, group or couples’ counseling, but can also involve psychological assessments.

Individual Counseling: Individual counseling is designed to help you address your concerns, make better decisions, learn effective coping strategies, improve your personal skills and acquire a better awareness of your thoughts, feelings and actions. While in counseling, you may also examine beliefs and ways of thinking about the world, reflect on patterns of behavior, increase personal confidence, and become more aware of the needs of others.

Group Counseling: A treatment modality for 4 or more individuals who meet on a predetermined basis, with 1 or more counselors, for the purpose of achieving mental health-related goals.

Psychological Assessment: Psychological assessment and interpretation are an effort to understand the individual, in terms of both current functioning and functioning prior to the emergence of the particular problem that brought the individual in for assessment. Assessments are conducted as needed and you will be given feedback regarding the assessment.

Typically, counseling is provided on a short term basis (about 6-10 sessions). If longer term counseling is needed, the counselor at Sahayam will discuss this with you and would help you as needed.`,
    },
    {
      title: 'CRISIS INTERVENTION',
      image: '/images/crisis-intervention.png',
      content: `Crisis Intervention is an intensive, short-term way to help people cope with and overcome serious personal crises. Thus, we at Sahayam are available to the university staff and students to help them cope with any mental health crises that occur among the university population. The counselor is primarily concerned about your safety and well-being and that of people around you. For that reason, he/she may ask you questions about whether you're having any thoughts about harming yourself or someone else, about how well you are managing daily activities and about what kinds of alcohol, drugs and medications you may be taking.

Sometimes crisis situations are so serious that treatment in a psychiatric hospital or some other 24 hour treatment facility is necessary to ensure your safety and stabilize your situation. If your counselor determines that you need such intensive types of care, he/she may help you arrange admission to an appropriate facility. If you go to such a treatment facility, your Counseling Center staff member may stay in touch with the facility to make sure that appropriate mental health services are available to you after you are discharged. After you are discharged, it is extremely important for you to attend any follow-up treatment sessions that your counselor arranges for you.`,
    },
    {
      title: 'REFERRALS TO ON-CAMPUS OR OFF-CAMPUS SERVICES',
      image: '/images/referrals.png',
      content: `Staff members at the Counseling Center are knowledgeable about resources available to students both on-campus and within the community. If we are not able to meet your needs or if you just would rather see someone outside of the Counseling Center, we can help by making an appropriate referral.`,
    },
    {
      title: 'TRAINING / WORKSHOPS',
      image: '/images/training-workshops.png',
      content: `Sahayam staff conduct training programs to increase awareness on preventing suicides and anti-ragging. These programs consist of one hour long modules presented to staff and students to help them recognize warning signs of suicide and work to prevent the same. In addition, anti-ragging programs for students about the ill-effects of ragging and reasons to fight against ragging are also conducted. Sahayam staff also conducts trainings on stress management and preventing anxiety. If you would like us to conduct a workshop in your college or department, please contact us at sahayamou@gmail.com.`,
    },
    {
      title: 'CONFIDENTIALITY',
      image: '/images/confidentiality.png',
      content: `The Counseling Center respects your right to confidentiality. Although the Center maintains case files, our records are open only to authorized Center staff. They are not shared with other offices or departments of the University and they do not become part of any University record. No information, including the fact that you've made an appointment or sought services, is shared with anyone without your written consent.

There are, however, a few exceptions to confidentiality: We are obligated to keep you safe and thus if you tell us about wanting to harm yourself or someone else and/or current child abuse (sexual, physical, or emotional) or neglect of a child, in these two situations, we are ethically obligated to take any necessary action to prevent harm from occurring. Thus, this can sometimes mean that confidentiality cannot be maintained under the above two circumstances. However, please note that even under these conditions, we only share information necessary to keep you safe and do not share other information about you.`,
    },
  ];

  return (
    <Stack spacing={5}>
      <Card>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            How to Receive Counseling Services
          </Typography>
          <Typography variant="body1" paragraph>
            When you come in for a first appointment, you will be asked to complete a few minutes of paperwork, and then you will see a counselor, who will aid you with any immediate crisis and who will help you decide what you need in order to address yours problems/concerns.
          </Typography>
          <Typography variant="body1" paragraph>
            The Counseling Center offers a full range of counseling services to all currently-admitted students, at no charge. These services include:
          </Typography>
        </CardContent>
      </Card>

      {sections.map((section, index) => {
        const isEven = index % 2 === 0;

        return (
          <Card
            key={section.title}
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
                    alignItems: 'center',           // vertically center image & text
                    justifyContent: 'space-between',
                    gap: 3,
                    flexWrap: { xs: 'wrap', md: 'nowrap' },
                }}
                >
                {/* Image — 25% width */}
                <Box
                    component="img"
                    src={section.image}
                    alt={section.title}
                    sx={{
                    flexBasis: { xs: '100%', md: '25%' },
                    maxWidth: { xs: '100%', md: '25%' },
                    height: { xs: 'auto', md: '80%' }, // makes it slightly smaller than full card height
                    objectFit: 'contain',               // shows full image
                    objectPosition: 'center',           // centers inside box
                    borderRadius: 2,
                    p: 1,
                    alignSelf: 'center',                // ensures the image aligns to center even if text grows
                    }}
                />

                {/* Text — 75% width */}
                <Box
                    sx={{
                    flexBasis: { xs: '100%', md: '75%' },
                    maxWidth: { xs: '100%', md: '75%' },
                    textAlign:  'left',
                    alignSelf: 'center',                // vertically centers text with image
                    }}
                >
                    <Typography variant="h5" gutterBottom>
                    {section.title}
                    </Typography>
                    {section.content.split('\\n').map((para, i) => (
                    <Typography sx={{ whiteSpace: 'pre-line' }}>
                    {section.content}
                  </Typography>
                  
                    ))}
                </Box>
                </Box>

            </CardContent>
          </Card>
        );
      })}
    </Stack>
  );
}
