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
  format?: string;
  introductionHeading?: string;
  introduction: string;
  image: string;
  imageAlt: string;
  sections: {
    title: string;
    text: string;
    items?: string[];
    ordered?: boolean;
    agenda?: { minutes: number; label: string; activity?: string }[];
    example?: string;
  }[];
  actions: EnquiryAction[];
  enquiryNotes: string[];
  enquiryTitle?: string;
}

export const programmesPath = '/programmes/';
export const programmeHref = (slug: string) => `${programmesPath}${slug}/`;
export const directoryPath = (pathname: string) =>
  pathname.replace(/\/index\.html$/, '/').replace(/\/?$/, '/');

export const enquiryHref = (programme: string, action: EnquiryAction) =>
  gmailComposeHref(`${programme}: ${action.label}`, emailBody(action.message, action.messagePrompt));

export const programmes: Programme[] = [
  {
    slug: 'one-to-one-mentorship',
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
        messagePrompt: 'SHARE YOUR STUDIES AND THE GUIDANCE YOU NEED',
      },
      {
        label: 'Volunteer as a mentor',
        message: 'I would like to volunteer as a mentor for the One-to-One Mentorship initiative.',
        messagePrompt: 'SHARE YOUR BACKGROUND AND HOW YOU CAN HELP',
      },
    ],
    enquiryNotes: ['Tell us whether you are a student or prospective mentor, your interests and your general availability. Please do not email sensitive personal records.'],
  },
  {
    slug: 'career-guidance-workshop',
    previousSlug: 'career-guidance',
    title: 'Career Guidance Workshop',
    summary: 'Explore what software developers and testers do, try a short classroom activity, and choose a first project.',
    directorySummary: 'A free, 60-minute group workshop led by a working professional. Students compare two entry-level roles through one familiar example: a college event sign-up form.',
    audience: 'First-year BTech, BCA and BSc Computer Science students, with an initial focus on government and under-resourced colleges in Uttar Pradesh, including Noida.',
    status: 'Planned pilot',
    format: 'Free · 60 minutes · About 30–40 students',
    introductionHeading: 'What the workshop is',
    introduction: 'A working professional leads first-year students through a hands-on group session about two entry-level roles: software developer and software tester. Using a college event sign-up form, students explore how each role approaches the same task, ask questions and choose a small project to try over the next two weeks.',
    image: '/images/programmes/career-guidance.webp',
    imageAlt: 'Illustration of a professional answering questions from a group of Indian college students.',
    sections: [
      {
        title: "Who it's for",
        text: 'If you are in your first year of BTech, BCA or BSc Computer Science and are unsure which role to explore or what to practise first, this workshop is for you. The pilot focuses on government and under-resourced colleges in Uttar Pradesh, including Noida. All you need is pen and paper; no laptop or coding experience is needed.',
      },
      {
        title: 'What happens in the hour',
        text: 'The same college event sign-up form runs through the discussion and the exercise.',
        agenda: [
          { minutes: 5, label: 'Meet the speaker', activity: 'A quick show of hands helps them find out what students already know about the two roles.' },
          { minutes: 20, label: 'Walk through the form together', activity: 'What information does it need? What happens if the last seat is taken or someone registers twice? See how a developer and a tester approach the same questions.' },
          { minutes: 15, label: 'Work in pairs', activity: 'Choose one rule, sketch how it should work, and write two examples to check it. For instance: a first registration gets a confirmation; a duplicate does not reserve another seat.' },
          { minutes: 10, label: 'Ask the speaker', activity: 'Discuss day-to-day work and the skills worth practising first.' },
          { minutes: 5, label: 'Choose a next step', activity: 'Write down one role, one skill and one small project to try in the next two weeks.' },
          { minutes: 5, label: 'Flex time for transitions' },
        ],
      },
      {
        title: 'What students take away',
        text: 'Each student keeps a note that answers three prompts: “One role I want to explore, one skill it uses, and one small project I’ll try.”',
        example: '“I want to explore software testing. I’ll practise writing test cases by listing five ways to check my college library’s book-renewal process.”',
        items: ['This is a single group session. Faculty can offer a follow-up discussion, but students do not need to submit their project to Utthan.'],
      },
    ],
    actions: [
      {
        label: 'Request a workshop for your college',
        message: 'I would like to discuss hosting the Career Guidance Workshop at our college.',
        messagePrompt: 'SHARE YOUR COLLEGE AND LOCATION, COURSE AND YEAR, APPROXIMATE GROUP SIZE, AND PREFERRED LANGUAGE OR FORMAT',
      },
      {
        label: 'Volunteer as a speaker',
        message: 'I would like to volunteer as a speaker for the Career Guidance Workshop.',
        messagePrompt: 'SHARE YOUR EXPERIENCE IN SOFTWARE DEVELOPMENT OR TESTING, LANGUAGES AND AVAILABILITY',
      },
    ],
    enquiryTitle: 'How a college can host it',
    enquiryNotes: [
      'Utthan coordinates the speaker and materials, subject to availability. The college nominates a faculty contact, brings the student group together and arranges a room with a board or projector.',
      'The proposed format is in person. A speaker can join online if students are together with a faculty facilitator. The language can be Hindi, English or a mix, depending on the group and speaker.',
      'To enquire, share your college and location, course and year, approximate group size, and preferred language or format. A request is not a confirmed booking.',
    ],
  },
  {
    slug: 'ai-upskilling',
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
        messagePrompt: 'SHARE YOUR LEARNER GROUP AND LEARNING GOALS',
      },
      {
        label: 'Volunteer as a facilitator',
        message: 'I would like to volunteer as a facilitator for AI Upskilling & Practical Applications sessions.',
        messagePrompt: 'SHARE YOUR EXPERIENCE AND AI TOPICS YOU CAN TEACH',
      },
    ],
    enquiryNotes: ['Share the subject area, learner group, preferred format and available devices or internet access. Facilitators can tell us about their practical teaching experience.'],
  },
  {
    slug: 'tuition-centre',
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
        text: 'The location, opening date, class levels, eligibility, fees, timetable and capacity have not been confirmed. The centre is not being presented as open for admissions.',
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
        messagePrompt: 'DESCRIBE THE LEARNING SUPPORT YOU NEED OR YOUR QUESTIONS',
      },
    ],
    enquiryNotes: ['Let us know what learning support you are looking for. Please avoid sending sensitive student information or documents.'],
  },
];
