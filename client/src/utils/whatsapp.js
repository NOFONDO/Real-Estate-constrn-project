// Builds a wa.me link with a pre-filled message.
export function buildWhatsAppLink(message) {
  const number = import.meta.env.VITE_WHATSAPP_NUMBER || '';
  const text = encodeURIComponent(message);
  return `https://wa.me/${number}?text=${text}`;
}

export const WHATSAPP_MESSAGES = {
  property: (title) =>
    `Hello SCHALOM Construction & Real Estate Company, I am interested in "${title}". Please provide more information.`,
  construction: 'Hello SCHALOM Construction & Real Estate Company, I would like to discuss a construction project.',
  general: 'Hello SCHALOM Construction & Real Estate Company, I would like more information.',
};
