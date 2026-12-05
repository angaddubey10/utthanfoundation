export const publicPhone = '+917618058814';
export const contactEmail = 'contact@utthanfoundation.org';
export const contactCcEmail = 'hello.utthanfoundation@gmail.com';
export const contactMailto = `mailto:${contactEmail}?cc=${encodeURIComponent(contactCcEmail)}`;

export interface EnquiryAction {
  label: string;
  message: string;
  messagePrompt: string;
}

export const generalEnquiry: EnquiryAction = {
  label: 'Website enquiry',
  message: 'I’d like to know more about your programmes and how I can get involved.',
  messagePrompt: 'WRITE YOUR MESSAGE',
};

export function emailDraftLinks(subject: string, { message, messagePrompt }: EnquiryAction) {
  const body = [
    'Hello Utthan Foundation,', '', `Website enquiry: ${message}`, '',
    'NAME: [ENTER YOUR NAME]', 'PHONE / WHATSAPP: [ENTER YOUR NUMBER]',
    `MESSAGE: [${messagePrompt}]`, '', 'Thank you.',
  ].join('\r\n');
  return {
    app: `${contactMailto}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    gmail: `https://mail.google.com/mail/u/0/?${new URLSearchParams({ tf: 'cm', to: contactEmail, cc: contactCcEmail, su: subject, body })}`,
  };
}

export function whatsAppHref(message: string, mobile: boolean) {
  const phone = publicPhone.slice(1);
  const text = encodeURIComponent(`Hello Utthan Foundation! ${message}`);
  return mobile
    ? `https://wa.me/${phone}?text=${text}`
    : `https://web.whatsapp.com/send?phone=${phone}&text=${text}`;
}
