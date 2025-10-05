// --- File: src/pages/Resources.jsx ---
import { Stack, Card, CardContent, Typography, List, ListItem } from '@mui/material';

export default function Resources() {
  return (
    <Stack spacing={2} sx={{ my: 3 }}>

      {/* When should I seek psychological counseling? */}
      <Card>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            When Should I Seek Psychological Counseling?
          </Typography>
          <List sx={{ listStyleType: 'disc', pl: 4 }}>
            <ListItem sx={{ display: 'list-item' }}>You are feeling overwhelmed and helpless</ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              Your problems do not seem to get better despite your efforts and help from family and friends
            </ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              You find it difficult to carry out everyday activities: for example, you are unable to concentrate on
              assignments at work and your job performance is suffering as a result.
            </ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              You worry excessively, expect the worst or are constantly on edge.
            </ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              Your actions are harmful to yourself or to others: for instance, you are drinking too much alcohol,
              abusing drugs or becoming overly argumentative and aggressive.
            </ListItem>
          </List>
          <Typography variant="body2" color="text.secondary">
            In case your issues are unique and don't fit the above considerations please contact our counselors at
            Sahayam to help you.
          </Typography>
        </CardContent>
      </Card>

      {/* Reasons students seek counselling */}
      <Card>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            What Are Some of the Reasons Students Seek Counselling?
          </Typography>
          <List sx={{ listStyleType: 'disc', pl: 4 }}>
            <ListItem sx={{ display: 'list-item' }}>Concerns about relationships</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Problems with college or studying</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Questions about your future</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Adjusting to college and being away from home</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Questions about your sexuality</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Wanting to improve your family relationships</ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              Wanting to be more assertive or improve your self-confidence
            </ListItem>
            <ListItem sx={{ display: 'list-item' }}>Not feeling like your “old” self</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Eating too much or too little</ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              Consuming alcohol or other drugs more than you’d like
            </ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              Difficulty balancing all the demands of college student life
            </ListItem>
            <ListItem sx={{ display: 'list-item' }}>Thinking about ending your life</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Grieving over the death of someone close to you</ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              Difficulty taking care of your normal ‘day to day’ life
            </ListItem>
            <ListItem sx={{ display: 'list-item' }}>Concerned about someone close to you</ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              Recovering from unwanted sexual contact or violence
            </ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              Carrying a secret that you’ve never told anyone, but wish you could
            </ListItem>
          </List>
          <Typography variant="body2" color="text.secondary">
            If you are uncertain about whether you should seek counseling or not, our counsellors can help you with this
            as well. Come in and talk to our counsellors.
          </Typography>
        </CardContent>
      </Card>

      {/* Depression */}
      <Card>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Are You Depressed?
          </Typography>
          <Typography variant="body1" paragraph>
            If you identify with several of the following signs and symptoms, and they just won’t go away, you may be
            suffering from clinical depression.
          </Typography>

          <List sx={{ listStyleType: 'disc', pl: 4 }}>
            <ListItem sx={{ display: 'list-item' }}>You can’t sleep or you sleep too much</ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              You can’t concentrate or find that previously easy tasks are now difficult
            </ListItem>
            <ListItem sx={{ display: 'list-item' }}>You feel hopeless and helpless</ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              You can’t control your negative thoughts, no matter how much you try
            </ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              You have lost your appetite or you can’t stop eating
            </ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              You are much more irritable and short-tempered than usual
            </ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              You have thoughts that life is not worth living (Seek help immediately if this is the case)
            </ListItem>
          </List>

          <Typography variant="subtitle1" gutterBottom sx={{ mt: 1 }}>
            Common signs and symptoms of DEPRESSION:
          </Typography>

          <List sx={{ listStyleType: 'disc', pl: 4 }}>
            <ListItem sx={{ display: 'list-item' }}>
              Feelings of helplessness and hopelessness — A bleak outlook—nothing will ever get better and there’s
              nothing you can do to improve your situation.
            </ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              Loss of interest in daily activities — No interest in former hobbies, pastimes, social activities, or
              sex. You’ve lost your ability to feel joy and pleasure.
            </ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              Appetite or weight changes — Significant weight loss or weight gain—a change of more than 5% of body
              weight in a month.
            </ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              Sleep changes — Either insomnia, especially waking in the early hours of the morning, or oversleeping
              (also known as hypersomnia).
            </ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              Irritability or restlessness — Feeling agitated, restless, or on edge; low tolerance; everything and
              everyone gets on your nerves.
            </ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              Loss of energy — Feeling fatigued, sluggish, and physically drained; even small tasks are exhausting or
              take longer.
            </ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              Self-loathing — Strong feelings of worthlessness or guilt; harsh self-criticism for perceived faults and
              mistakes.
            </ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              Concentration problems — Trouble focusing, making decisions, or remembering things.
            </ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              Unexplained aches and pains — Headaches, back pain, aching muscles, and stomach pain.
            </ListItem>
          </List>

          <Typography variant="h6" gutterBottom sx={{ mt: 1 }}>
            Depression and Suicide
          </Typography>
          <Typography variant="body1" paragraph>
            Depression is a major risk factor for suicide. The deep despair and hopelessness that goes along with
            depression can make suicide feel like the only way to escape the pain. Thoughts of death or suicide are a
            serious symptom of depression, so take any suicidal talk or behavior seriously. It's not just a warning sign
            that the person is thinking about suicide: it's a cry for help.
          </Typography>
          <Typography variant="body1" paragraph>
            <strong>
              If you are suicidal or are having thoughts of harming yourself, please seek help immediately
            </strong>{' '}
            by calling <strong>8978191578</strong> between 10 am and 4 pm or going to your local hospital/doctor.
          </Typography>
        </CardContent>
      </Card>

      {/* Anxiety */}
      <Card>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Do You Have an Anxiety Disorder?
          </Typography>
          <Typography variant="body1" paragraph>
            If you identify with several of the following signs and symptoms, and they just won’t go away, you may be
            suffering from an anxiety disorder.
          </Typography>

          <List sx={{ listStyleType: 'disc', pl: 4 }}>
            <ListItem sx={{ display: 'list-item' }}>
              Are you constantly tense, worried, or on edge ?
            </ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              Does your anxiety interfere with your work, school, or family responsibilities ?
            </ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              Are you plagued by fears that you know are irrational, but can’t shake ?
            </ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              Do you believe that something bad will happen if certain things aren’t done a certain way ?
            </ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              Do you avoid everyday situations or activities because they make you anxious ?
            </ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              Do you experience sudden, unexpected attacks of heart-pounding panic ?
            </ListItem>
            <ListItem sx={{ display: 'list-item' }}>
              Do you feel like danger and catastrophe are around every corner ?
            </ListItem>
          </List>

          <Typography variant="body1" paragraph sx={{ mt: 1 }}>
            Because the anxiety disorders are a group of related conditions rather than a single disorder, they can look
            very different from person to person. But despite their different forms, all anxiety disorders share one
            major symptom: persistent or severe fear or worry in situations where most people wouldn’t feel threatened.
          </Typography>

          <Typography variant="subtitle1" gutterBottom>
            Emotional Symptoms of Anxiety
          </Typography>
          <List sx={{ listStyleType: 'disc', pl: 4 }}>
            <ListItem sx={{ display: 'list-item' }}>Feelings of apprehension or dread</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Trouble concentrating</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Feeling tense and jumpy</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Anticipating the worst</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Irritability</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Restlessness</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Watching for signs of danger</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Feeling like your mind’s gone blank</ListItem>
          </List>

          <Typography variant="subtitle1" gutterBottom sx={{ mt: 1 }}>
            Physical Symptoms of Anxiety
          </Typography>
          <List sx={{ listStyleType: 'disc', pl: 4 }}>
            <ListItem sx={{ display: 'list-item' }}>Pounding heart</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Sweating</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Stomach upset or dizziness</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Frequent urination or diarrhea</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Shortness of breath</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Tremors and twitches</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Muscle tension</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Headaches</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Fatigue</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Insomnia</ListItem>
          </List>

          <Typography variant="subtitle1" gutterBottom sx={{ mt: 1 }}>
            Symptoms of an Anxiety Attack
          </Typography>
          <List sx={{ listStyleType: 'disc', pl: 4 }}>
            <ListItem sx={{ display: 'list-item' }}>Surge of overwhelming panic</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Feeling of losing control or going crazy</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Heart palpitations or chest pain</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Feeling like you’re going to pass out</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Trouble breathing or choking sensation</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Hyperventilation</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Hot flashes or chills</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Trembling or shaking</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Nausea or stomach cramps</ListItem>
            <ListItem sx={{ display: 'list-item' }}>Feeling detached or unreal</ListItem>
          </List>

          <Typography variant="caption" color="text.secondary">
            Adapted from: http://counselingcenter.utk.edu • http://www.wrongdiagnosis.com/sym/concentration_difficulty.htm •
            http://gwired.gwu.edu/counsel/CounselingServices/PersonalCounseling/
          </Typography>
        </CardContent>
      </Card>
    </Stack>
  );
}
