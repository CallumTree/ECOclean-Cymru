export const WHATSAPP_NUMBER = "447432670535";
export const WHATSAPP_DISPLAY_NUMBER = "07432 670535";

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const PHONE_HREF = "tel:07432670535";

export const CONTACT_EMAIL = "leanne@ecocleancymru.com";

export const FACEBOOK_URL = "https://www.facebook.com/ecocleancymru";
export const TIKTOK_URL = "https://www.tiktok.com/@ecocleancymru";

export const SITE_URL = "https://ecocleancymru.com";

export const COMPANY = {
  tradingName: "ECOclean Cymru",
  legalName: "ECC Cleaning Services Ltd",
  number: "16987318",
  registeredIn: "England and Wales",
  registeredOffice: "12 James Street, Neyland, Milford Haven, SA73 1RP",
};

export const WEB3FORMS_ACCESS_KEY = "dd18c611-7469-46b7-8d93-ed42f4204cb4";
