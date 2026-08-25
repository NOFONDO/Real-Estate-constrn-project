import { AlertTriangle } from 'lucide-react';

export default function ErrorMessage({ message = 'Unable to load this content. Please try again.' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
      <AlertTriangle className="text-forest-700" size={28} />
      <p className="text-stone-600">{message}</p>
    </div>
  );
}
