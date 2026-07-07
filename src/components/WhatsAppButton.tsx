import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const phoneNumber = '918919032184';
  const message = 'Hello! I would like to inquire about tour packages.';

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 px-4 py-3 md:px-6 md:py-4 group animate-pulse-slow"
    >
      <MessageCircle size={24} className="animate-float" />
      <span className="hidden md:inline font-medium">Chat with us</span>
    </a>
  );
}
