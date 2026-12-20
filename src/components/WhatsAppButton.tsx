import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const phoneNumber = '918919032184';
  const message = 'Hello! I would like to inquire about tour packages.';

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-4 right-4 z-40 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 px-3.5 py-2.5"
    >
      <MessageCircle size={20} />
      <span className="hidden md:inline text-sm font-medium">Chat with us</span>
    </a>
  );
}
