// Custom inline SVG icons with bespoke animations. No emojis used.
// Colors come from currentColor + the --gold token.

type IconProps = { className?: string };

export function PenIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none">
      <g className="icon-pen">
        <path d="M8 40l4-10 22-22 8 8-22 22-10 4z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M30 12l8 8" stroke="var(--gold)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M8 40l6-2" stroke="var(--gold)" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function BookIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" style={{ perspective: "200px" }}>
      <g>
        <path d="M6 10c6-2 12-2 18 2v28c-6-4-12-4-18-2V10z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" fill="currentColor" fillOpacity="0.06" />
        <g className="icon-book">
          <path d="M24 12c6-4 12-4 18-2v28c-6-2-12-2-18 2V12z" stroke="var(--gold)" strokeWidth="2.5" strokeLinejoin="round" fill="var(--gold)" fillOpacity="0.12" />
          <path d="M28 18h10M28 24h10M28 30h8" stroke="var(--gold)" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

export function ChatIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none">
      <g className="icon-chat">
        <path d="M8 12a4 4 0 014-4h24a4 4 0 014 4v18a4 4 0 01-4 4H20l-8 6v-6h-0a4 4 0 01-4-4V12z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        <circle cx="18" cy="21" r="2" fill="var(--gold)" />
        <circle cx="24" cy="21" r="2" fill="var(--gold)" />
        <circle cx="30" cy="21" r="2" fill="var(--gold)" />
      </g>
    </svg>
  );
}

export function CapIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none">
      <g className="icon-cap">
        <path d="M4 20l20-10 20 10-20 10L4 20z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" fill="currentColor" fillOpacity="0.08" />
        <path d="M12 24v8c0 3 5 6 12 6s12-3 12-6v-8" stroke="var(--gold)" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M40 20v10" stroke="var(--gold)" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="40" cy="32" r="2" fill="var(--gold)" />
      </g>
    </svg>
  );
}

export function GlobeIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none">
      <circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="2.5" />
      <g className="icon-globe" style={{ transformOrigin: "24px 24px" }}>
        <ellipse cx="24" cy="24" rx="18" ry="8" stroke="var(--gold)" strokeWidth="2" />
        <ellipse cx="24" cy="24" rx="8" ry="18" stroke="var(--gold)" strokeWidth="2" />
        <path d="M6 24h36" stroke="var(--gold)" strokeWidth="2" />
      </g>
    </svg>
  );
}

export function MicIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none">
      <g className="icon-mic" style={{ transformOrigin: "24px 24px" }}>
        <rect x="18" y="6" width="12" height="22" rx="6" stroke="currentColor" strokeWidth="2.5" fill="var(--gold)" fillOpacity="0.15" />
        <path d="M10 22a14 14 0 0028 0" stroke="var(--gold)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M24 36v6M16 42h16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function TrophyIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none">
      <g className="icon-trophy">
        <path d="M14 6h20v10a10 10 0 01-20 0V6z" stroke="currentColor" strokeWidth="2.5" fill="var(--gold)" fillOpacity="0.2" />
        <path d="M14 10H8v4a6 6 0 006 6M34 10h6v4a6 6 0 01-6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M20 30h8l-1 6h-6l-1-6zM16 40h16" stroke="var(--gold)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

export function HeadphoneIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none">
      <path d="M8 28a16 16 0 0132 0" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <g className="icon-chat">
        <rect x="6" y="26" width="8" height="14" rx="3" stroke="var(--gold)" strokeWidth="2.5" fill="var(--gold)" fillOpacity="0.2" />
        <rect x="34" y="26" width="8" height="14" rx="3" stroke="var(--gold)" strokeWidth="2.5" fill="var(--gold)" fillOpacity="0.2" />
      </g>
    </svg>
  );
}

// Brand icons
export function WhatsAppIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.978-.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
    </svg>
  );
}

export function YouTubeIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  );
}

export function FacebookIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  );
}

export function PhoneIcon({ className = "" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.96.37 1.9.72 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.91.35 1.85.59 2.81.72A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
