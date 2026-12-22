export type OfficePhone = {
  label: string;
  href: string;
  whatsapp: string;
};

export const officePhone = {
  label: "+234 707 660 9399",
  href: "tel:+2347076609399",
  whatsapp: "https://wa.me/2347076609399",
} satisfies OfficePhone;

export const officePhones: OfficePhone[] = [officePhone];