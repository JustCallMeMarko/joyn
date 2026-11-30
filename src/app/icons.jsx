// Stroke icons on a 24px grid (Lucide-style paths), one consistent set.
const base = { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
const I = (paths) => (props) => <svg {...base} {...props}>{paths}</svg>;

export const HomeI = I(<><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /></>);
export const SearchI = I(<><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></>);
export const ChatI = I(<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z" />);
export const UserI = I(<><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>);
export const UsersI = I(<><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><path d="M16 4.5a3.5 3.5 0 0 1 0 7" /><path d="M18 14a6.5 6.5 0 0 1 3.5 6" /></>);
export const SendI = I(<><path d="M22 2 11 13" /><path d="M22 2 15 22l-4-9-9-4Z" /></>);
export const ClockI = I(<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>);
export const PinI = I(<><circle cx="12" cy="10" r="3" /><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7Z" /></>);
export const CheckI = I(<path d="M5 13l4 4L19 7" />);
export const ShieldI = I(<><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6Z" /><path d="m9 12 2 2 4-4" /></>);
export const LockI = I(<><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></>);
export const RouteI = I(<><circle cx="6" cy="19" r="2.5" /><circle cx="18" cy="5" r="2.5" /><path d="M8.5 19H16a3.5 3.5 0 0 0 0-7H8a3.5 3.5 0 0 1 0-7h7.5" /></>);
export const CarI = I(<><path d="M5 17h14" /><path d="M3 17v-4l2-5h14l2 5v4" /><circle cx="7.5" cy="17.5" r="1.8" /><circle cx="16.5" cy="17.5" r="1.8" /></>);
export const BackI = I(<path d="M15 18 9 12l6-6" />);
export const CloseI = I(<path d="M6 6l12 12M18 6 6 18" />);
export const MailI = I(<><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>);
export const IdI = I(<><rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="9" cy="11" r="2" /><path d="M6 16a3 3 0 0 1 6 0" /><path d="M15 10h3M15 14h3" /></>);
export const StarI = I(<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9Z" />);
export const PlayI = I(<path d="M7 4v16l13-8Z" />);
export const SwapI = I(<><path d="M7 4v16" /><path d="m3 8 4-4 4 4" /><path d="M17 20V4" /><path d="m21 16-4 4-4-4" /></>);
export const PlusI = I(<path d="M12 5v14M5 12h14" />);
export const LogoutI = I(<><path d="M15 4h4v16h-4" /><path d="M10 8l-4 4 4 4" /><path d="M6 12h10" /></>);
