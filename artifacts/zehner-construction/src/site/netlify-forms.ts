export type ContactFields = {
  fullName: string;
  phone: string;
  email: string;
  service: string;
  message: string;
  website: string;
};

export function encodeContactForm(fields: ContactFields): string {
  return new URLSearchParams({
    'form-name': 'contact',
    fullName: fields.fullName.trim(),
    phone: fields.phone.trim(),
    email: fields.email.trim(),
    service: fields.service,
    message: fields.message.trim(),
    website: fields.website,
  }).toString();
}

export async function submitContactForm(fields: ContactFields): Promise<void> {
  if (import.meta.env.DEV) {
    throw new Error('This preview cannot send inquiries. Submissions will work after the site is deployed to Netlify with form detection enabled.');
  }
  const response = await fetch(import.meta.env.BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: encodeContactForm(fields),
  });
  if (!response.ok) {
    throw new Error('Your request could not be submitted. Please try again or call us directly.');
  }
}
