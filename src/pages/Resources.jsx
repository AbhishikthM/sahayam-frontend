import {
  Stack, Box, Typography, List, ListItem,
  Accordion, AccordionSummary, AccordionDetails,
  Alert,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import SchoolIcon from '@mui/icons-material/School';
import MoodBadIcon from '@mui/icons-material/MoodBad';
import SentimentVeryDissatisfiedIcon from '@mui/icons-material/SentimentVeryDissatisfied';

const seekList = [
  'You are feeling overwhelmed and helpless.',
  'Your problems do not seem to get better despite your efforts and help from family and friends.',
  'You find it difficult to carry out everyday activities — for example, you are unable to concentrate on assignments and your performance is suffering.',
  'You worry excessively, expect the worst, or are constantly on edge.',
  'Your actions are harmful to yourself or others: for instance, you are drinking too much, abusing drugs, or becoming overly argumentative.',
];

const reasonsList = [
  'Concerns about relationships',
  'Problems with college or studying',
  'Questions about your future',
  'Adjusting to college and being away from home',
  'Questions about your sexuality',
  'Wanting to improve your family relationships',
  'Wanting to be more assertive or improve your self-confidence',
  'Not feeling like your "old" self',
  'Eating too much or too little',
  'Consuming alcohol or other drugs more than you\'d like',
  'Difficulty balancing all the demands of college life',
  'Thinking about ending your life',
  'Grieving over the death of someone close to you',
  'Difficulty taking care of your normal day-to-day life',
  'Concerned about someone close to you',
  'Recovering from unwanted sexual contact or violence',
  'Carrying a secret you\'ve never told anyone, but wish you could',
];

const depressionSigns = [
  "You can't sleep or you sleep too much.",
  "You can't concentrate or find that previously easy tasks are now difficult.",
  'You feel hopeless and helpless.',
  "You can't control your negative thoughts, no matter how much you try.",
  "You have lost your appetite or you can't stop eating.",
  'You are much more irritable and short-tempered than usual.',
  'You have thoughts that life is not worth living.',
];

const depressionSymptoms = [
  { label: 'Feelings of helplessness and hopelessness', desc: 'A bleak outlook — nothing will ever get better and there\'s nothing you can do to improve your situation.' },
  { label: 'Loss of interest in daily activities', desc: 'No interest in former hobbies, pastimes, social activities, or sex. You\'ve lost your ability to feel joy and pleasure.' },
  { label: 'Appetite or weight changes', desc: 'Significant weight loss or gain — a change of more than 5% of body weight in a month.' },
  { label: 'Sleep changes', desc: 'Either insomnia, especially waking in the early hours, or oversleeping (hypersomnia).' },
  { label: 'Irritability or restlessness', desc: 'Feeling agitated, restless, or on edge; low tolerance; everything and everyone gets on your nerves.' },
  { label: 'Loss of energy', desc: 'Feeling fatigued, sluggish, and physically drained; even small tasks are exhausting.' },
  { label: 'Self-loathing', desc: 'Strong feelings of worthlessness or guilt; harsh self-criticism for perceived faults and mistakes.' },
  { label: 'Concentration problems', desc: 'Trouble focusing, making decisions, or remembering things.' },
  { label: 'Unexplained aches and pains', desc: 'Headaches, back pain, aching muscles, and stomach pain.' },
];

const anxietySigns = [
  'Are you constantly tense, worried, or on edge?',
  'Does your anxiety interfere with your work, school, or family responsibilities?',
  'Are you plagued by fears that you know are irrational, but can\'t shake?',
  'Do you believe something bad will happen if certain things aren\'t done a certain way?',
  'Do you avoid everyday situations or activities because they make you anxious?',
  'Do you experience sudden, unexpected attacks of heart-pounding panic?',
  'Do you feel like danger and catastrophe are around every corner?',
];

const anxietyEmotional = [
  'Feelings of apprehension or dread',
  'Trouble concentrating',
  'Feeling tense and jumpy',
  'Anticipating the worst',
  'Irritability',
  'Restlessness',
  'Watching for signs of danger',
  "Feeling like your mind's gone blank",
];

const anxietyPhysical = [
  'Pounding heart',
  'Sweating',
  'Stomach upset or dizziness',
  'Frequent urination or diarrhea',
  'Shortness of breath',
  'Tremors and twitches',
  'Muscle tension',
  'Headaches',
  'Fatigue',
  'Insomnia',
];

const anxietyAttack = [
  'Surge of overwhelming panic',
  'Feeling of losing control or going crazy',
  'Heart palpitations or chest pain',
  'Feeling like you\'re going to pass out',
  'Trouble breathing or choking sensation',
  'Hyperventilation',
  'Hot flashes or chills',
  'Trembling or shaking',
  'Nausea or stomach cramps',
  'Feeling detached or unreal',
];

function BulletList({ items }) {
  return (
    <List disablePadding>
      {items.map((item) => (
        <ListItem
          key={typeof item === 'string' ? item : item.label}
          sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, py: 0.5, px: 0 }}
        >
          <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: 'primary.main', mt: 1, flexShrink: 0 }} />
          <Box>
            {typeof item === 'string' ? (
              <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>{item}</Typography>
            ) : (
              <>
                <Typography variant="body2" fontWeight={600}>{item.label}</Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>{item.desc}</Typography>
              </>
            )}
          </Box>
        </ListItem>
      ))}
    </List>
  );
}

const sections = [
  {
    id: 'when',
    icon: <HelpOutlineIcon sx={{ color: '#3D7A6B' }} />,
    title: 'When Should I Seek Psychological Counseling?',
    color: '#3D7A6B',
    content: (
      <Stack spacing={2}>
        <BulletList items={seekList} />
        <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic', pt: 1 }}>
          If your issues feel unique and don't fit these considerations, please contact our counselors at Sahayam — we're here to help.
        </Typography>
      </Stack>
    ),
  },
  {
    id: 'reasons',
    icon: <SchoolIcon sx={{ color: '#C4956A' }} />,
    title: 'What Are Some of the Reasons Students Seek Counselling?',
    color: '#C4956A',
    content: (
      <Stack spacing={2}>
        <BulletList items={reasonsList} />
        <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic', pt: 1 }}>
          If you are uncertain whether you should seek counseling, come in and talk to our counselors — that's what we're here for.
        </Typography>
      </Stack>
    ),
  },
  {
    id: 'depression',
    icon: <MoodBadIcon sx={{ color: '#6B7FA6' }} />,
    title: 'Are You Depressed?',
    color: '#6B7FA6',
    content: (
      <Stack spacing={3}>
        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.75 }}>
          If you identify with several of the following signs and they just won't go away, you may be suffering from clinical depression.
        </Typography>

        <BulletList items={depressionSigns} />

        <Box>
          <Typography variant="subtitle1" fontWeight={700} gutterBottom>
            Common Signs & Symptoms of Depression
          </Typography>
          <BulletList items={depressionSymptoms} />
        </Box>

        <Box>
          <Typography variant="subtitle1" fontWeight={700} gutterBottom>
            Depression and Suicide
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.75, mb: 2 }}>
            Depression is a major risk factor for suicide. The deep despair and hopelessness that goes along with depression can make suicide feel like the only way to escape the pain. Thoughts of death or suicide are a serious symptom — take any suicidal talk or behavior seriously. It is a cry for help.
          </Typography>
          <Alert
            severity="error"
            icon={false}
            sx={{ borderRadius: 2, fontWeight: 500 }}
          >
            If you are suicidal or having thoughts of harming yourself, please call{' '}
            <strong>89781 91578</strong> between 10 am and 4 pm, or go to your nearest hospital immediately.
          </Alert>
        </Box>
      </Stack>
    ),
  },
  {
    id: 'anxiety',
    icon: <SentimentVeryDissatisfiedIcon sx={{ color: '#7BAAA8' }} />,
    title: 'Do You Have an Anxiety Disorder?',
    color: '#7BAAA8',
    content: (
      <Stack spacing={3}>
        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.75 }}>
          If you identify with several of the following signs and they just won't go away, you may be suffering from an anxiety disorder.
        </Typography>

        <BulletList items={anxietySigns} />

        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.75 }}>
          Because anxiety disorders are a group of related conditions, they can look very different from person to person. But all anxiety disorders share one major symptom: persistent or severe fear or worry in situations where most people wouldn't feel threatened.
        </Typography>

        <Grid2Columns
          left={
            <Box>
              <Typography variant="subtitle1" fontWeight={700} gutterBottom>Emotional Symptoms</Typography>
              <BulletList items={anxietyEmotional} />
            </Box>
          }
          right={
            <Box>
              <Typography variant="subtitle1" fontWeight={700} gutterBottom>Physical Symptoms</Typography>
              <BulletList items={anxietyPhysical} />
            </Box>
          }
        />

        <Box>
          <Typography variant="subtitle1" fontWeight={700} gutterBottom>Symptoms of an Anxiety Attack</Typography>
          <BulletList items={anxietyAttack} />
        </Box>

        <Typography variant="caption" color="text.disabled">
          Adapted from: counselingcenter.utk.edu · wrongdiagnosis.com · gwired.gwu.edu/counsel
        </Typography>
      </Stack>
    ),
  },
];

function Grid2Columns({ left, right }) {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 3 }}>
      {left}
      {right}
    </Box>
  );
}

export default function Resources() {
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
          Know More
        </Typography>
        <Typography variant="h3" gutterBottom sx={{ mt: 0.5 }}>
          Mental Health Resources
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 640, lineHeight: 1.8 }}>
          Information to help you understand your mental health, recognize signs that support might help,
          and feel confident reaching out. Click any section to expand.
        </Typography>
      </Box>

      {/* Accordion sections */}
      <Box>
        {sections.map((s, idx) => (
          <Accordion
            key={s.id}
            defaultExpanded={idx === 0}
            elevation={2}
            sx={{
              mb: 2,
              borderRadius: '12px !important',
              '&:before': { display: 'none' },
              overflow: 'hidden',
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              sx={{
                bgcolor: '#FAFAF8',
                borderLeft: `4px solid ${s.color}`,
                py: 1,
                '& .MuiAccordionSummary-content': { alignItems: 'center', gap: 1.5 },
              }}
            >
              {s.icon}
              <Typography variant="h6" fontWeight={600}>
                {s.title}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ p: { xs: 2, md: 3 } }}>
              {s.content}
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </Stack>
  );
}
