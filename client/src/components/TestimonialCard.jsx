import { Star } from 'lucide-react';

export default function TestimonialCard({ testimonial }) {
  return (
    <div className="card p-8 flex flex-col gap-4 h-full">
      <div className="flex gap-1 text-forest-600">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={16} fill={i < testimonial.rating ? 'currentColor' : 'none'} />
        ))}
      </div>
      <p className="text-stone-600 leading-relaxed italic">"{testimonial.message}"</p>
      <div className="mt-auto pt-4 border-t border-stone-100">
        <p className="font-medium text-stone-900">{testimonial.clientName}</p>
        {testimonial.service && <p className="text-xs text-stone-500">{testimonial.service}</p>}
        {testimonial.isSample && (
          <p className="text-[11px] text-stone-400 mt-1 font-mono">Sample testimonial</p>
        )}
      </div>
    </div>
  );
}
