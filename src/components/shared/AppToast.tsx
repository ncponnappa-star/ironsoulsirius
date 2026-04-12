// src/components/shared/Toast.tsx
interface Props { message: string; }
export function Toast({ message }: Props) {
  if (!message) return null;
  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 bg-[#12121f] border border-white/15 rounded-2xl px-5 py-3 text-sm font-semibold z-[60] shadow-2xl backdrop-blur-xl whitespace-nowrap animate-slideDown">
      {message}
    </div>
  );
}
