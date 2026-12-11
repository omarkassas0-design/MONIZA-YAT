
declare module 'lucide-react' {
  import * as React from 'react';

  type LucideIconProps = React.SVGProps<SVGSVGElement> & {
    size?: string | number;
    color?: string;
    strokeWidth?: string | number;
    absoluteStrokeWidth?: boolean;
  };

  type LucideIcon = React.FC<LucideIconProps>;

  export const Anchor: LucideIcon;
  export const ArrowDown: LucideIcon;
  export const ArrowRight: LucideIcon;
  export const CalendarDays: LucideIcon;
  export const Check: LucideIcon;
  export const ChevronDown: LucideIcon;
  export const Clock3: LucideIcon;
  export const Globe2: LucideIcon;
  export const Instagram: LucideIcon;
  export const Mail: LucideIcon;
  export const MapPin: LucideIcon;
  export const Menu: LucideIcon;
  export const MessageCircle: LucideIcon;
  export const Phone: LucideIcon;
  export const ShieldCheck: LucideIcon;
  export const Ship: LucideIcon;
  export const Users: LucideIcon;
  export const X: LucideIcon;
}
