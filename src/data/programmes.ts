import { emailBody, type EmailDraft } from './contact';

interface EnquiryAction {
  label: string;
  message: string;
  messagePrompt: string;
}

export interface Programme {
  slug: string;
  previousSlug?: string;
  title: string;
  summary: string;
  directorySummary?: string;
  audience: string;
  introduction?: string;
  image: string;
  imageAlt: string;
  featuredProgramme?: { slug: string; heading: string; text: string; linkLabel: string };
  sections: {
    title: string;
    text?: string;
    enquiryLink?: string;
    items?: string[];
    ordered?: boolean;
    agenda?: { minutes: number; label: string; activity?: string; emphasis?: string }[];
    example?: string;
  }[];
  actions: EnquiryAction[];
  enquiry:
    | { kind: 'general'; notes: string[] }
    | { kind: 'invitation'; title: string; details: { label: string; text: string }[]; volunteerPrompt: string };
}

export const programmesPath = '/programmes/';
const mentorshipSlug = 'one-on-one-mentorship';
const mentorshipTitle = 'One-on-One Mentorship';
const aiTitle = 'Build Your AI Skills';
const workshopAudience = 'This workshop is for college students in any field, especially those in their first or second year.';
export const programmeHref = (slug: string) => `${programmesPath}${slug}/`;
export const directoryPath = (pathname: string) =>
  pathname.replace(/\/index\.html$/, '/').replace(/\/?$/, '/');

export const enquiryDraft = (programme: string, action: EnquiryAction): EmailDraft => ({
  subject: `${programme}: ${action.label}`,
  body: emailBody(action.message, action.messagePrompt),
});

export const programmes: Programme[] = [
  {
    slug: mentorshipSlug,
    previousSlug: 'one-to-one-mentorship',
    title: mentorshipTitle,
    summary: 'Work with the same volunteer mentor over months as you explore career options, practise skills and decide where to go next.',
    audience: 'Students who don’t have easy access to professional guidance.',
    image: '/images/programmes/mentorship.webp',
    imageAlt: 'Illustration of an Indian college student and a professional discussing a notebook together.',
    sections: [
      {
        title: 'Getting to know your mentor',
        text: 'You don’t need a career plan to start. The first conversation is about getting to know each other: what you enjoy, where you feel stuck and what experience your mentor can share. A pairing can last a few months or a year. You and your mentor agree on a timeframe and how often to meet.',
        enquiryLink: 'Interested in a mentor? Start here',
      },
      {
        title: 'A goal to work towards',
        text: 'Think about a decision you’d like to feel ready for in a few months. Your mentor helps you break it into steps that fit around your studies. Choose where to start and something you can bring back to discuss.',
        example: 'A commerce student wants to know whether to pursue an accounting internship next term. As a first step, they agree to make an expense sheet with sample figures and notice which parts of the work they enjoy.',
      },
      {
        title: 'Between conversations',
        text: 'Try a step on your own, then bring back a question, a piece of work or something that didn’t go as expected. The commerce student might discover they enjoy finding out why two totals don’t match. At their next meeting, the mentor could show how an accountant investigates a discrepancy and suggest another one to try.',
      },
      {
        title: 'Looking back as you go',
        text: 'Every so often, look back across several meetings rather than just the last task. What can you do now that you couldn’t at the start? What do you want to explore next? By the time the student is choosing internships, they and their mentor can draw on months of examples to weigh up which roles fit. Changing direction is a useful outcome, too.',
      },
    ],
    actions: [
      {
        label: 'Express interest in mentorship',
        message: `I am a student and would like to express interest in ${mentorshipTitle}.`,
        messagePrompt: 'SHARE WHAT YOU ARE STUDYING, WHAT YOU WOULD LIKE TO TALK ABOUT AND YOUR GENERAL AVAILABILITY. PLEASE DO NOT INCLUDE SENSITIVE DOCUMENTS',
      },
      {
        label: 'Volunteer as a mentor',
        message: `I would like to volunteer as a mentor for ${mentorshipTitle}.`,
        messagePrompt: 'SHARE YOUR PROFESSIONAL EXPERIENCE, HOW YOU CAN HELP AND YOUR GENERAL AVAILABILITY. PLEASE DO NOT INCLUDE SENSITIVE DOCUMENTS',
      },
    ],
    enquiry: {
      kind: 'invitation',
      title: 'Connecting with a mentor',
      details: [
        { label: 'Introduce yourself', text: 'Tell us what you’re studying, what you’d like to talk about and when you’re generally available. Please don’t send ID documents or marksheets.' },
        { label: 'Finding a mentor', text: 'A match depends on your interests, a volunteer’s experience and the time you can both commit. An enquiry doesn’t guarantee a match.' },
        { label: 'Before you connect', text: 'Ask Utthan about mentor screening, consent, how to stay in touch and whom to contact if you have a concern.' },
      ],
      volunteerPrompt: 'Working professional? Help a student build skills and make career decisions over time.',
    },
  },
  {
    slug: 'career-guidance-workshop',
    previousSlug: 'career-guidance',
    title: 'Career Guidance Workshop',
    summary: 'Explore what software developers and testers do, try a short classroom activity, and choose a first project.',
    directorySummary: 'A free, 60-minute group workshop led by a working professional. Students compare two entry-level roles through one familiar example: a college event sign-up form.',
    audience: workshopAudience,
    image: '/images/programmes/career-guidance.webp',
    imageAlt: 'Illustration of a professional answering questions from a group of Indian college students.',
    featuredProgramme: {
      slug: mentorshipSlug,
      heading: 'Looking for one-on-one guidance?',
      text: `If you have limited access to career guidance and would like help choosing your next steps, you can express interest in Utthan’s ${mentorshipTitle} programme.`,
      linkLabel: `Explore ${mentorshipTitle}`,
    },
    sections: [
      {
        title: 'What the workshop is',
        text: 'An industry professional leads a group session on entry-level roles that relate to what students are studying. Using a practical example, the speaker shows what people in each role do day to day, then answers students’ questions about the work and how to get started. Students choose one role to explore and a small project to try over the next two weeks.',
        enquiryLink: 'Hosting this at your college? See hosting details',
      },
      {
        title: "Who it's for",
        text: `${workshopAudience} You might be deciding which roles to explore, or you might already have one in mind and want to understand the day-to-day work and the skills it takes.`,
      },
      {
        title: 'What happens in the hour',
        agenda: [
          { minutes: 5, label: 'Meet the speaker', activity: 'Hear what the speaker does. A quick show of hands tells them which roles you already know.', emphasis: 'Post questions anonymously and vote for others throughout the session.' },
          { minutes: 20, label: 'Walk through an example', activity: 'See how two roles tackle one task: a developer builds an event sign-up form, and a tester checks it.' },
          { minutes: 15, label: 'Work in pairs', activity: 'Pick one role and sketch how you’d handle part of the task with a partner.' },
          { minutes: 5, label: 'Choose a next step', activity: 'Choose one role, one skill and a small project to try over the next two weeks.' },
          { minutes: 15, label: 'Ask the speaker', activity: 'The speaker starts with the most-voted questions and makes time for follow-ups.' },
        ],
      },
      {
        title: 'What students take away',
        text: 'You’ll leave with a plan of your own: one role you want to explore, one skill to practise and a small project to try over the next two weeks.',
        example: '“I want to explore event coordination. To practise scheduling, I’ll draft a timetable for our next college event, with a time and a person responsible for each activity.”',
      },
    ],
    actions: [
      {
        label: 'Request a workshop for your college',
        message: 'I would like to discuss hosting the Career Guidance Workshop at our college.',
        messagePrompt: 'SHARE YOUR COLLEGE NAME AND LOCATION, COURSE AND YEAR, AND APPROXIMATE GROUP SIZE',
      },
      {
        label: 'Volunteer as a speaker',
        message: 'I would like to volunteer as a speaker for the Career Guidance Workshop.',
        messagePrompt: 'SHARE YOUR PROFESSIONAL EXPERIENCE, LANGUAGES AND AVAILABILITY',
      },
    ],
    enquiry: {
      kind: 'invitation',
      title: 'How your college can host a workshop',
      volunteerPrompt: 'Working professional? Share your experience with students.',
      details: [
        { label: 'What Utthan arranges', text: 'We coordinate the speaker and provide the workshop materials.' },
        { label: 'What your college arranges', text: 'Choose a student or faculty member to coordinate the workshop, get permission from the college administration and arrange a room for the group. A projector is helpful but optional. The speaker can join in person or online.' },
        { label: 'What to include in your request', text: 'Tell us your college name and location, the students’ course and year, and roughly how many will attend.' },
      ],
    },
  },
  {
    slug: 'ai-upskilling',
    previousSlug: 'ai-upskilling-and-practical-applications',
    title: aiTitle,
    summary: 'An interactive group session guided by an AI expert. Learners share questions from their studies or work, try ideas together and compare what they find.',
    audience: 'College classes, student clubs and other groups learning together in any subject. Beginners are welcome.',
    image: '/images/programmes/ai-upskilling.webp',
    imageAlt: 'Illustration of Indian learners and an educator using laptops with computing, spreadsheet and science diagrams.',
    sections: [
      {
        title: 'What would your group like to try?',
        text: 'Build Your AI Skills is a group learning session. Bring a task from your studies or everyday work and hear what others are trying to do. Someone might need help sorting a spreadsheet; a classmate might already have an approach worth testing. Together you choose which questions to explore. No coding experience is needed.',
        enquiryLink: 'Bring a session to your group',
      },
      {
        title: 'Try it together and compare answers',
        text: 'The AI expert can suggest a tool or a starting question. Learners try different approaches, show each other the results and ask follow-up questions. The expert helps the group check where an answer went wrong or when a simpler method would work just as well.',
        example: 'A class counted 18, 24 and 30 bicycles at the gate on three mornings. One learner asks AI what the counts mean; another asks it to describe only what was counted. They compare the replies. The expert asks, “Which words can we back up?” The class can say the counts rose, but not why people chose to cycle.',
      },
      {
        title: 'Where could you use AI?',
        text: 'These are examples, not a fixed syllabus. Bring a task from your own field.',
        items: [
          'Commerce: ask for a formula to total a sample invoice. Work it out by hand and see if the results agree.',
          'History: ask whose point of view a public speech represents. Find a line in the speech that supports or challenges the tool’s reading.',
          'Science: turn a public research abstract into revision notes. Compare each claim with the abstract and put back any uncertainty the tool left out.',
          'Education: turn a short reading into three quiz questions. Try answering each one using only the reading.',
          'Computing: ask for an explanation of a short function. Predict what it will do with a sample input, then run the function to check.',
        ],
      },
      {
        title: 'Before you use or submit it',
        text: 'Practise with public material or made-up examples, not names, marksheets or private records. Open any source the tool cites and check that it supports the claim. If you can’t verify something, leave it out. For assessed work, follow your institution’s rules on whether and how to acknowledge AI assistance.',
      },
    ],
    actions: [
      {
        label: 'Request a group AI session',
        message: `I would like to enquire about a ${aiTitle} session for our group.`,
        messagePrompt: 'DESCRIBE YOUR GROUP AND A QUESTION OR TASK YOUR LEARNERS WOULD LIKE TO EXPLORE TOGETHER. SAY WHETHER YOU PREFER TO MEET IN PERSON OR ONLINE AND WHAT DEVICES, INTERNET OR AI TOOLS YOUR GROUP CAN ALREADY USE. PLEASE DO NOT SEND STUDENT RECORDS',
      },
      {
        label: 'Volunteer as a facilitator',
        message: `I would like to volunteer as a facilitator for ${aiTitle}.`,
        messagePrompt: 'SHARE YOUR SUBJECT OR TEACHING EXPERIENCE AND ONE AI EXERCISE YOU COULD GUIDE LEARNERS THROUGH',
      },
    ],
    enquiry: {
      kind: 'invitation',
      title: 'A session for your group',
      details: [
        { label: 'Bring your questions', text: 'Tell us who’s taking part, whether they’ve used AI before and a question the group would like to explore together. Please use examples rather than sharing student records.' },
        { label: 'Discuss the setup', text: 'Would you prefer to meet in person or online? Let us know what devices, internet access and AI tools, if any, your group already has. Utthan can discuss options with you before a session is confirmed.' },
      ],
      volunteerPrompt: 'Have an example from your subject that others could learn from?',
    },
  },
  {
    slug: 'tuition-center',
    previousSlug: 'tuition-centre',
    title: 'Community Education Centre',
    summary: 'In-person evening classes close to home for schoolchildren whose families cannot afford private tuition.',
    audience: 'Schoolchildren in communities with limited access to affordable after-school teaching.',
    image: '/images/programmes/tuition-centre.webp',
    imageAlt: 'Conceptual illustration of an Indian educator helping a small group of school learners with books.',
    sections: [
      {
        title: 'A place to learn after school',
        text: 'When a child gets stuck in class, paying for a private tutor isn’t an option for every family. The aim of our community centres is to bring evening classes into those neighbourhoods, so children can sit down with a teacher, ask questions and practise close to home.',
        enquiryLink: 'Looking for classes in your area?',
      },
      {
        title: 'An evening at the centre',
        text: 'A child can bring a schoolbook or a question they didn’t get to ask that day. A teacher listens to what they already understand, explains the difficult part another way and gives them time to try for themselves.',
        example: 'A child can read a story aloud but struggles to retell it. The teacher asks them to pick out what happened first, what changed and how the story ended. Together they retell it, then the child tries a new passage in their own words.',
      },
      {
        title: 'Learning beyond tonight’s homework',
        text: 'Evening classes give children time to return to a skill over several visits. That might mean reading a paragraph with less help, explaining how they solved a maths problem or knowing which question to ask when they get stuck.',
      },
    ],
    actions: [
      {
        label: 'Ask about evening classes',
        message: 'I would like to ask about Community Education Centre classes in my area.',
        messagePrompt: 'SHARE YOUR TOWN OR NEIGHBOURHOOD, THE CLASS LEVEL AND WHAT LEARNING SUPPORT WOULD HELP. PLEASE DO NOT SEND A CHILD’S NAME, HOME ADDRESS OR SCHOOL RECORDS',
      },
      {
        label: 'Express interest in teaching',
        message: 'I would like to ask about volunteering to teach evening classes at a Community Education Centre.',
        messagePrompt: 'SHARE YOUR AREA, WHAT YOU COULD HELP CHILDREN LEARN AND YOUR EVENING AVAILABILITY',
      },
    ],
    enquiry: {
      kind: 'invitation',
      title: 'Evening classes in your area',
      details: [
        { label: 'Admissions', text: 'Admissions are not open. Families can ask Utthan about locations, class levels and timings. An enquiry does not reserve a place.' },
        { label: 'What to share', text: 'Your town or neighbourhood, the child’s class level and what they would like help with are enough. Please don’t send a child’s name, home address or school records.' },
      ],
      volunteerPrompt: 'Could you give an evening to help children learn in your community?',
    },
  },
];
