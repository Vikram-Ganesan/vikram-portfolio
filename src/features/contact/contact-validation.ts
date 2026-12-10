import { contactSection } from '../../constants/sections/contact-section';

export const CONTACT_VALIDATION_FIELDS = ['name', 'email', 'message'] as const;
export const CONTACT_ERROR_IDS = {
  name: 'contact-name-error',
  email: 'contact-email-error',
  message: 'contact-message-error',
} as const;

export interface ContactValidationInput {
  readonly name: string;
  readonly email: string;
  readonly message: string;
}

export type ContactFieldErrors = Partial<
  Record<(typeof CONTACT_VALIDATION_FIELDS)[number], string>
>;

export function validateContactInquiry({
  name,
  email,
  message,
}: ContactValidationInput): ContactFieldErrors {
  return {
    ...(!name ? { name: contactSection.validation.nameRequired } : {}),
    ...(!email
      ? { email: contactSection.validation.emailRequired }
      : !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ? { email: contactSection.validation.emailInvalid }
        : {}),
    ...(!message ? { message: contactSection.validation.messageRequired } : {}),
  };
}
