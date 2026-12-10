export const contactSection = {
  eyebrow: 'GET IN TOUCH',
  title: "Let's build something meaningful together.",
  description:
    'I am open to Full-Stack Software Engineer and Software Engineer opportunities where I can contribute to scalable applications, backend services, enterprise integrations, and intelligent workflows.',
  locationLine:
    'Based in Chennai, India. Open to opportunities in Chennai, Coimbatore, Bengaluru (Bangalore), Hyderabad, the UAE, and remote roles.',
  nameLabel: 'Name',
  emailLabel: 'Email',
  subjectLabel: 'Subject',
  messageLabel: 'Message',
  action: 'Send message',
  namePlaceholder: 'Your name',
  emailPlaceholder: 'you@company.com',
  subjectPlaceholder: 'Business enquiry or opportunity',
  messagePlaceholder:
    'Share a business enquiry, job opportunity, collaboration, or project idea...',
  validation: {
    nameRequired: 'Name is required.',
    emailRequired: 'Email is required.',
    emailInvalid: 'Enter a valid email address.',
    messageRequired: 'Message is required.',
    summary: 'Please correct the highlighted fields.',
    sending: 'Sending your message...',
    sent: 'Your message has been sent. Thank you for reaching out.',
    sendFailed: 'Your message could not be sent. Please try again or email me directly.',
    notConfigured: 'The contact form is not configured yet. Please email me directly.',
  },
} as const;
