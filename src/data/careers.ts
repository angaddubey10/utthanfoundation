export const careersPath = '/careers/';
export const careerHref = (slug: string) => `${careersPath}${slug}/`;

export const careersMetadata = {
  title: 'Careers | Utthan Foundation',
  description: 'Explore part-time and full-time openings in college partnerships and event coordination at Utthan Foundation in Noida. Apply through our application form.',
};

export const collegePartnershipsRole = {
  slug: 'college-partnerships-associate',
  title: 'College Partnerships Associate',
  metaDescription: 'Join Utthan Foundation as a College Partnerships Associate in Noida. Part-time or full-time, helping colleges host free career-guidance workshops.',
  introduction: 'Our immediate focus is a free, one-hour Career Guidance Workshop, where industry professionals help students understand entry-level roles, practical skills and career paths.',
  facts: [
    { label: 'Location', text: 'Noida. Hybrid, with campus visits across Noida, Greater Noida and Ghaziabad.' },
    { label: 'Employment', text: 'Part-time or full-time.' },
    { label: 'Hours', text: '15-40 hours per week, depending on the agreed arrangement, including weekday campus visits.' },
    { label: 'Pay', text: 'Part-time (15-20 hours/week): INR 8,000-15,000/month gross, based on experience. Full-time: negotiable, based on experience and agreed hours. Approved local travel reimbursed at actual cost monthly.' },
    { label: 'Start', text: 'Immediate / within 2 weeks.' },
  ],
  responsibilities: [
    {
      label: 'Find suitable colleges',
      text: 'Identify institutions where students have limited career-guidance opportunities and build a practical outreach list.',
    },
    {
      label: 'Make introductions',
      text: 'Visit campuses and contact principals, faculty, National Service Scheme (NSS) officers and placement teams by phone and email.',
    },
    {
      label: 'Understand student needs',
      text: 'Discuss courses, year groups, language preferences and available facilities, especially for first- and second-year students.',
    },
    {
      label: 'Turn interest into sessions',
      text: 'Explain the workshop, secure permission and identify a college coordinator. Confirm dates, student groups and arrangements with the college and foundation team before committing.',
    },
    {
      label: 'Support delivery',
      text: 'Coordinate with faculty and speakers on the room or online setup, help sessions run smoothly and collect brief feedback.',
    },
    {
      label: 'Follow through',
      text: 'Maintain a simple record of contacts, visits, responses and next steps. Stay in touch about upcoming sessions and useful follow-up activities.',
    },
  ],
  requirements: [
    "Pursuing or completed a bachelor's degree in any discipline.",
    'Fluent Hindi and clear written English for professional conversations and emails.',
    'Reliable follow-up, good organisation and comfort maintaining a basic spreadsheet.',
    'Availability for weekday campus visits and local travel.',
    'Coordination experience is helpful, not required; no existing college network needed.',
  ],
  benefits: "Hands-on experience in college partnerships and the social sector, team mentoring and an experience letter, with a reference on good performance. Hours can be agreed around the role's campus-visit and coordination needs.",
  scopeNote: 'This is outreach, not admissions sales, fundraising, teaching or one-to-one mentoring.',
  safeguarding: 'Complete our safeguarding briefing before fieldwork. Work through faculty and approved channels, meet students in group settings with faculty informed, and respect student privacy. No private student messaging or promises of jobs, admissions or certificates.',
  applicationUrl: 'https://forms.gle/tn8XodDxFJo8PXVW7',
};

export const eventsCoordinatorRole = {
  slug: 'events-coordinator',
  title: 'Events Coordinator - College Events',
  metaDescription: 'Join Utthan Foundation as an Events Coordinator in Noida. Part-time or full-time, planning and hosting free workshops and learning events at colleges.',
  introduction: 'Help plan and host free career-guidance workshops and other learning events at colleges. Work with the college partnerships team, faculty, speakers and volunteers to turn an agreed session into a well-run event.',
  facts: collegePartnershipsRole.facts,
  responsibilities: [
    {
      label: 'Plan each event',
      text: 'Prepare a checklist covering the date, room, permissions, equipment, materials, volunteers and a backup plan with the college and foundation team.',
    },
    {
      label: 'Coordinate people',
      text: 'Confirm speakers, faculty contacts and volunteers, share the agenda and make sure everyone knows their role and timing.',
    },
    {
      label: 'Arrange the setup',
      text: 'Check the room, sound and internet, prepare attendance and feedback forms, and organise joining links for online speakers.',
    },
    {
      label: 'Host on the day',
      text: 'Welcome students and speakers, introduce the session, manage time and audience questions, and handle practical issues calmly.',
    },
    {
      label: 'Respect consent and privacy',
      text: 'Coordinate through faculty and approved channels. Take or share photos and recordings only with the required permissions and consent.',
    },
    {
      label: 'Close the loop',
      text: 'Collect attendance and feedback, share a short event report within three days, and keep the events calendar and approved expense tracker up to date.',
    },
  ],
  requirements: [
    'Experience organising at least one event, such as a college fest, society programme or volunteer activity.',
    'Confident Hindi communication and clear written English for invitations and checklists.',
    'Good organisation, reliable follow-up and calm problem-solving when plans change.',
    'Comfort with Google Sheets, Google Forms and Google Meet or Zoom.',
    'Availability for local travel, weekday college events and occasional weekend events by agreement.',
    'No particular degree is required; practical event experience matters.',
  ],
  benefits: 'Hands-on experience in event hosting, logistics and the social sector, team mentoring and an experience letter, with a reference on good performance. Event and planning hours are agreed around the programme calendar.',
  scopeNote: 'This is event hosting and coordination, not admissions sales, fundraising, teaching or one-to-one mentoring. Industry speakers deliver the workshop content.',
  safeguarding: collegePartnershipsRole.safeguarding,
  applicationUrl: collegePartnershipsRole.applicationUrl,
};

export const careersRoles = [collegePartnershipsRole, eventsCoordinatorRole];
export type CareerRole = (typeof careersRoles)[number];
