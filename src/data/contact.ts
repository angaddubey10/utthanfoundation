export const contactEmail = 'hello.utthanfoundation@gmail.com';

export const emailBody = (message: string, messagePrompt: string) => [
  'Hello Utthan Foundation,',
  '',
  `Website enquiry: ${message}`,
  '',
  'NAME: [ENTER YOUR NAME]',
  'PHONE / WHATSAPP: [ENTER YOUR NUMBER]',
  `MESSAGE: [${messagePrompt}]`,
  '',
  'Thank you.',
].join('\n');

export interface EmailDraft {
  subject: string;
  body: string;
}

export const emailDraftLinks = ({ subject, body }: EmailDraft) => ({
  app: `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\r?\n/g, '\r\n'))}`,
  gmail: `https://mail.google.com/mail/u/0/?${new URLSearchParams({
    tf: 'cm',
    to: contactEmail,
    su: subject,
    body,
  })}`,
});

export const generalContactDraft: EmailDraft = {
  subject: 'Website enquiry | Utthan Foundation',
  body: emailBody('I would like to connect and explore your work.', 'WRITE YOUR MESSAGE'),
};
