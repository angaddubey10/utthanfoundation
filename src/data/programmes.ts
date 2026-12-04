import { emailBody, gmailComposeHref } from './contact';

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
  status: 'Planned' | 'Planned pilot' | 'In development';
  showStatusInHeader?: boolean;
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
    | { kind: 'hosting'; title: string; details: { label: string; text: string }[] };
}

export const programmesPath = '/programmes/';
const mentorshipSlug = 'one-on-one-mentorship';
export const programmeHref = (slug: string) => `${programmesPath}${slug}/`;
export const directoryPath = (pathname: string) =>
  pathname.replace(/\/index\.html$/, '/').replace(/\/?$/, '/');

export const enquiryHref = (programme: string, action: EnquiryAction) =>
  gmailComposeHref(`${programme}: ${action.label}`, emailBody(action.message, action.messagePrompt));

export const programmes: Programme[] = [
  {
    slug: mentorshipSlug,
    previousSlug: 'one-to-one-mentorship',
    title: 'One-to-One Mentorship',
    summary: 'Explore career goals and build a learning plan with a volunteer mentor.',
    audience: 'Students with limited access to professional guidance.',
    status: 'Planned',
    introduction: 'Access to someone who listens can make a difference. We are preparing a long-term mentorship initiative for students with limited access to professional guidance, separate from our group talks and workshops.',
    image: '/images/programmes/mentorship.webp',
    imageAlt: 'Illustration of an Indian college student and a professional discussing a notebook together.',
    sections: [
      {
        title: 'Guidance shaped around the student',
        text: 'The intended focus is a supportive, individual relationship that helps students make informed choices and take manageable next steps.',
        items: ['Set personal learning and career goals.', 'Explore career paths with a volunteer professional.', 'Develop practical learning plans and review progress through regular follow-ups.'],
      },
      {
        title: 'A proposed mentorship journey',
        text: 'The process is being developed. Expressing interest is an enquiry, not an enrolment or a confirmed mentor match.',
        ordered: true,
        items: ['Express interest as a student or volunteer mentor.', 'Have an introductory conversation about goals, interests and availability.', 'Explore a suitable mentor match, subject to readiness and availability.', 'Agree on a learning plan and ongoing check-ins together.'],
      },
      {
        title: 'Building a safe foundation',
        text: 'Before launch, we need to establish screening, mentor orientation, consent and safe communication processes. These are preparation priorities, not services already in place.',
        items: ['Clear expectations and boundaries for students and mentors.', 'Consent and appropriate safeguarding arrangements.', 'A safe way to communicate and raise concerns.'],
      },
      {
        title: 'Who can express interest?',
        text: 'Students seeking individual guidance and professionals willing to volunteer can contact us. There is no fixed duration, guaranteed match or promise of immediate availability.',
      },
    ],
    actions: [
      {
        label: 'Express interest in mentorship',
        message: 'I am a student and would like to express interest in the One-to-One Mentorship initiative.',
        messagePrompt: 'SHARE YOUR STUDIES, THE GUIDANCE YOU NEED AND YOUR GENERAL AVAILABILITY',
      },
      {
        label: 'Volunteer as a mentor',
        message: 'I would like to volunteer as a mentor for the One-to-One Mentorship initiative.',
        messagePrompt: 'SHARE YOUR BACKGROUND AND HOW YOU CAN HELP',
      },
    ],
    enquiry: { kind: 'general', notes: ['Tell us whether you are a student or prospective mentor, your interests and your general availability. Please do not email sensitive personal records.'] },
  },
  {
    slug: 'career-guidance-workshop',
    previousSlug: 'career-guidance',
    title: 'Career Guidance Workshop',
    summary: 'Explore what software developers and testers do, try a short classroom activity, and choose a first project.',
    directorySummary: 'A free, 60-minute group workshop led by a working professional. Students compare two entry-level roles through one familiar example: a college event sign-up form.',
    audience: 'First-year BTech, BCA and BSc Computer Science students, with an initial focus on government and under-resourced colleges in Uttar Pradesh, including Noida.',
    status: 'Planned pilot',
    showStatusInHeader: false,
    image: '/images/programmes/career-guidance.webp',
    imageAlt: 'Illustration of a professional answering questions from a group of Indian college students.',
    featuredProgramme: {
      slug: mentorshipSlug,
      heading: 'Looking for one-to-one guidance?',
      text: 'If you have limited access to career guidance and would like help choosing your next steps, you can express interest in Utthan’s One-to-One Mentorship programme.',
      linkLabel: 'Explore One-to-One Mentorship',
    },
    sections: [
      {
        title: 'What the workshop is',
        text: 'An industry professional leads a group session on entry-level roles that relate to what students are studying. Using a practical example, the speaker shows what people in each role do day to day, then answers students’ questions about the work and how to get started. Students choose one role to explore and a small project to try over the next two weeks.',
        enquiryLink: 'Hosting this at your college? See hosting details',
      },
      {
        title: "Who it's for",
        text: 'This workshop is for college students in any field, especially those in their first or second year. You might be deciding which roles to explore, or you might already have one in mind and want to understand the day-to-day work and the skills it takes.',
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
      kind: 'hosting',
      title: 'How your college can host a workshop',
      details: [
        { label: 'What Utthan arranges', text: 'We coordinate the speaker and provide the workshop materials.' },
        { label: 'What your college arranges', text: 'Choose a student or faculty member to coordinate the workshop, get permission from the college administration and arrange a room for the group. A projector is helpful but optional. The speaker can join in person or online.' },
        { label: 'What to include in your request', text: 'Tell us your college name and location, the students’ course and year, and roughly how many will attend.' },
      ],
    },
  },
  {
    slug: 'ai-upskilling-and-practical-applications',
    previousSlug: 'ai-upskilling',
    title: 'AI Upskilling & Practical Applications',
    summary: 'Try AI tools on subject-specific tasks and learn how to check the results.',
    audience: 'Learner groups across disciplines, from computing and commerce to science and education.',
    status: 'Planned',
    introduction: 'AI learning is not only for computer science. We are preparing workshops, seminars and webinars that help learners explore AI tools in their own academic and professional contexts, through demonstrations and guided exercises.',
    image: '/images/programmes/ai-upskilling.webp',
    imageAlt: 'Illustration of Indian learners and an educator using laptops with computing, spreadsheet and science diagrams.',
    sections: [
      {
        title: 'Applications across subjects',
        text: 'Examples would be adapted to the group, its learning needs and the tools available.',
        items: ['Computing: coding assistance, debugging and understanding generated code.', 'Commerce: spreadsheet analysis and business communication.', 'Sciences: learning support and exploring research literature, with source verification.', 'Education: lesson planning and creating learning materials.'],
      },
      {
        title: 'Learn by trying, then checking',
        text: 'A facilitator would demonstrate a practical task, guide learners through an exercise and discuss the result. The aim is to build judgement, not simply to accept a tool\'s answer.',
        items: ['Frame a clear question or task.', 'Try an application relevant to the subject.', 'Check accuracy, sources and limitations before using the result.'],
      },
      {
        title: 'Responsible use comes first',
        text: 'AI can produce confident but incorrect answers. Learners should verify outputs and sources, protect privacy and follow their institution\'s academic integrity rules.',
        items: ['Do not put sensitive, personal or confidential information into public AI tools.', 'Review generated code, calculations and factual claims independently.', 'Use AI to support understanding, not to misrepresent someone else\'s work as your own.'],
      },
      {
        title: 'What is being prepared',
        text: 'Session formats and availability are still being developed. We do not promise paid tool access, certifications or employment. Colleges and volunteer facilitators can enquire about a suitable learning session.',
      },
    ],
    actions: [
      {
        label: 'Request an AI learning session',
        message: 'I would like to explore an AI Upskilling & Practical Applications session for our learner group.',
        messagePrompt: 'SHARE THE SUBJECT AREA, LEARNER GROUP, PREFERRED FORMAT AND AVAILABLE DEVICES OR INTERNET ACCESS',
      },
      {
        label: 'Volunteer as a facilitator',
        message: 'I would like to volunteer as a facilitator for AI Upskilling & Practical Applications sessions.',
        messagePrompt: 'SHARE YOUR EXPERIENCE AND AI TOPICS YOU CAN TEACH',
      },
    ],
    enquiry: { kind: 'general', notes: ['Share the subject area, learner group, preferred format and available devices or internet access. Facilitators can tell us about their practical teaching experience.'] },
  },
  {
    slug: 'tuition-center',
    previousSlug: 'tuition-centre',
    title: 'Tuition Centre',
    summary: 'Revisit academic concepts and build study habits through guided practice.',
    audience: 'Students and families seeking academic support. Class levels are not yet confirmed.',
    status: 'In development',
    introduction: 'We are developing a centre for academic learning support. The intended focus is a welcoming environment where students can ask questions, revisit concepts and practise what they learn.',
    image: '/images/programmes/tuition-centre.webp',
    imageAlt: 'Conceptual illustration of an Indian educator helping a small group of school learners with books.',
    sections: [
      {
        title: 'The intended learning support',
        text: 'We aim to create space for guided practice, help with understanding academic concepts and supportive learning habits. The final offering will be shared once arrangements are confirmed.',
      },
      {
        title: 'Details still to be confirmed',
        text: 'The centre is not yet open for admissions. The location, opening date, class levels, eligibility, fees, timetable and capacity have not been confirmed.',
      },
      {
        title: 'Make an enquiry',
        text: 'Students and families can ask about the planned centre. An enquiry does not reserve a place or confirm eligibility; we will discuss what information is available.',
      },
    ],
    actions: [
      {
        label: 'Enquire about the centre',
        message: 'I would like to enquire about the Tuition Centre currently in development.',
        messagePrompt: 'DESCRIBE THE LEARNING SUPPORT YOU ARE LOOKING FOR OR ASK A QUESTION ABOUT THE CENTRE',
      },
    ],
    enquiry: { kind: 'general', notes: ['Let us know what learning support you are looking for. Please avoid sending sensitive student information or documents.'] },
  },
];
