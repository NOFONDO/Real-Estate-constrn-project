import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink, WHATSAPP_MESSAGES } from '../utils/whatsapp';

export default function WhatsAppButton({ message = WHATSAPP_MESSAGES.general, floating = true, label = 'Chat With Us on WhatsApp' }) {
  const href = buildWhatsAppLink(message);

  if (!floating) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="btn-outline">
        <MessageCircle size={18} /> {label}
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-forest-600 hover:bg-forest-700 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-colors"
      aria-label="Chat with SCHALOM on WhatsApp"
    >
      <MessageCircle size={26} />
    </a>
  );
}
