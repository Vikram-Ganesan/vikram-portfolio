export interface EmailJsConfig {
  readonly serviceId: string;
  readonly templateId: string;
  readonly publicKey: string;
  readonly isConfigured: boolean;
}

interface Config {
  readonly emailjs: EmailJsConfig;
}

const emailJsServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim() || '';
const emailJsTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim() || '';
const emailJsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim() || '';

export const config: Config = {
  emailjs: {
    serviceId: emailJsServiceId,
    templateId: emailJsTemplateId,
    publicKey: emailJsPublicKey,
    isConfigured: Boolean(emailJsServiceId && emailJsTemplateId && emailJsPublicKey),
  },
};
