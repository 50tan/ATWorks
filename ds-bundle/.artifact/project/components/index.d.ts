import * as React from 'react';

/**
 * AtworksRoot — from @atworks/ui@0.1.0.
 */
export interface AtworksRootProps {
  /** Set false to keep the parent's background instead of the merino page colour. */
  background?: boolean;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

export declare const AtworksRoot: React.ComponentType<AtworksRootProps>;

/**
 * Avatar — from @atworks/ui@0.1.0.
 */
export interface AvatarProps {
  /** One or two letters shown in Bebas Neue. */
  initials: string;
  /** `sm` 36px, `md` 56px, `lg` 76px. */
  size?: "sm" | "md" | "lg";
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

export declare const Avatar: React.ComponentType<AvatarProps>;

/**
 * Button — from @atworks/ui@0.1.0.
 * @replaces button
 */
export interface ButtonProps {
  /** `primary` = solid brand blue with a sky offset shadow; `secondary` = merino with a blue offset shadow. */
  variant?: "primary" | "secondary";
  /** `sm` for card actions and dense rows. */
  size?: "sm" | "md";
  /** Optional icon rendered after the label (e.g. an arrow). */
  icon?: React.ReactNode;
  children?: React.ReactNode;
  href?: string;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
}

export declare const Button: React.ComponentType<ButtonProps>;

/**
 * Chip — from @atworks/ui@0.1.0.
 */
export interface ChipProps {
  /** Selected state; fills the chip brand blue and sets aria-pressed. */
  selected?: boolean;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

export declare const Chip: React.ComponentType<ChipProps>;

/**
 * ChoiceChip — from @atworks/ui@0.1.0.
 */
export interface ChoiceChipProps {
  /** Visible label. */
  label: React.ReactNode;
  /** `checkbox` for multi-select (default), `radio` for single-select groups sharing a `name`. */
  type?: "checkbox" | "radio";
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

export declare const ChoiceChip: React.ComponentType<ChoiceChipProps>;

/**
 * DisplayHeading — from @atworks/ui@0.1.0.
 */
export interface DisplayHeadingProps {
  /** Heading element to render. */
  as?: "h1" | "h2" | "h3" | "h4";
  /** `xl` hero (4-7.5rem), `lg` section title (2.6-4rem), `md` card title (1.8rem), `sm` label (1.3rem). */
  size?: "sm" | "md" | "lg" | "xl";
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

export declare const DisplayHeading: React.ComponentType<DisplayHeadingProps>;

/**
 * Eyebrow — from @atworks/ui@0.1.0.
 */
export interface EyebrowProps {
  /** Use merino text on brand-blue backgrounds. */
  onDark?: boolean;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

export declare const Eyebrow: React.ComponentType<EyebrowProps>;

/**
 * MemberCard — from @atworks/ui@0.1.0.
 */
export interface MemberCardProps {
  /** Person's name. Also used, uppercased, as the window title ("TANISHQ.EXE"). */
  name: string;
  /** Role line under the name. */
  role: string;
  /** Avatar letters; defaults to the first letter of the name. */
  initials?: string;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  /** `paper` = merino body; `blue` = brand-blue body with merino text and a sky title bar. */
  variant?: "paper" | "blue";
  /** Dashed border and no shadow: for empty states and "add new" placeholders. */
  dashed?: boolean;
  /** Tilt the window in 3D toward the pointer. Ignored when the user prefers reduced motion. */
  tilt?: boolean;
  /** Elements placed at the right end of the title bar, such as a close button. */
  actions?: React.ReactNode;
  /** Remove the 24px body padding, e.g. when the body starts with a full-bleed image. */
  flush?: boolean;
}

export declare const MemberCard: React.ComponentType<MemberCardProps>;

/**
 * ProjectCard — from @atworks/ui@0.1.0.
 */
export interface ProjectCardProps {
  /** Project name. */
  title: string;
  /** Shown in the title bar. */
  year?: string | number;
  /** One-line description. */
  summary: string;
  /** Category labels shown as Tags. */
  tags?: string[];
  /** Screenshot URL (16:10 works best). Without it, the first word of the title fills the thumbnail. */
  image?: string;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

export declare const ProjectCard: React.ComponentType<ProjectCardProps>;

/**
 * Section — from @atworks/ui@0.1.0.
 */
export interface SectionProps {
  /** Script line above the title. */
  eyebrow?: React.ReactNode;
  /** Section title (DisplayHeading lg). */
  title?: React.ReactNode;
  /** Short paragraph under the title. */
  intro?: React.ReactNode;
  /** `light` merino page, or `dark` brand-blue band with merino text. */
  tone?: "light" | "dark";
  children?: React.ReactNode;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
}

export declare const Section: React.ComponentType<SectionProps>;

/**
 * SelectField — from @atworks/ui@0.1.0.
 */
export interface SelectFieldProps {
  /** Visible label above the select. */
  label: React.ReactNode;
  /** Options as plain strings, or value/label pairs. */
  options: (string | { value: string; label: string; })[];
  /** Muted text after the label. */
  hint?: React.ReactNode;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

export declare const SelectField: React.ComponentType<SelectFieldProps>;

/**
 * ServiceCard — from @atworks/ui@0.1.0.
 */
export interface ServiceCardProps {
  /** An SVG icon (24x24 viewBox, stroke currentColor), shown in a sky tile. */
  icon?: React.ReactNode;
  /** Service name, e.g. "Landing Pages". */
  title: string;
  /** One or two sentences on what the client gets. */
  description: string;
  /** Call to action, usually a small Button ("Request this"). */
  action?: React.ReactNode;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  /** `paper` = merino body; `blue` = brand-blue body with merino text and a sky title bar. */
  variant?: "paper" | "blue";
  /** Dashed border and no shadow: for empty states and "add new" placeholders. */
  dashed?: boolean;
  /** Tilt the window in 3D toward the pointer. Ignored when the user prefers reduced motion. */
  tilt?: boolean;
  /** Elements placed at the right end of the title bar, such as a close button. */
  actions?: React.ReactNode;
  /** Remove the 24px body padding, e.g. when the body starts with a full-bleed image. */
  flush?: boolean;
}

export declare const ServiceCard: React.ComponentType<ServiceCardProps>;

/**
 * Tag — from @atworks/ui@0.1.0.
 */
export interface TagProps {
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

export declare const Tag: React.ComponentType<TagProps>;

/**
 * TagList — from @atworks/ui@0.1.0.
 */
export interface TagListProps {
  /** Labels to render as Tags. */
  tags: string[];
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

export declare const TagList: React.ComponentType<TagListProps>;

/**
 * Terminal — from @atworks/ui@0.1.0.
 */
export interface TerminalProps {
  /** Lines to show, top to bottom. */
  lines: string[];
  /** Type the lines out character by character and loop. Shows them all at once under reduced motion. */
  typing?: boolean;
  /** Milliseconds per character while typing. */
  speed?: number;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
}

export declare const Terminal: React.ComponentType<TerminalProps>;

/**
 * TextArea — from @atworks/ui@0.1.0.
 * @replaces textarea
 */
export interface TextAreaProps {
  /** Visible label above the textarea. */
  label: React.ReactNode;
  /** Muted text after the label, e.g. "(optional)". */
  hint?: React.ReactNode;
  /** Error message; turns the border red. */
  error?: React.ReactNode;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

export declare const TextArea: React.ComponentType<TextAreaProps>;

/**
 * TextField — from @atworks/ui@0.1.0.
 * @replaces input
 */
export interface TextFieldProps {
  /** Visible label above the input. */
  label: React.ReactNode;
  /** Muted text after the label, e.g. "(optional)". */
  hint?: React.ReactNode;
  /** Error message; turns the border red and links it with aria-describedby. */
  error?: React.ReactNode;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

export declare const TextField: React.ComponentType<TextFieldProps>;

/**
 * Timeline — from @atworks/ui@0.1.0.
 */
export interface TimelineProps {
  /** The steps, in order. 3-5 reads best; collapses to two columns on narrow screens. */
  steps: TimelineStep[];
  style?: react.CSSProperties;
  className?: string;
  id?: string;
  children?: React.ReactNode;
}

export declare const Timeline: React.ComponentType<TimelineProps>;

/**
 * Window — from @atworks/ui@0.1.0.
 */
export interface WindowProps {
  /** Text in the title bar, shown in spaced uppercase (e.g. "PROFILE.EXE"). Omit for lights only. */
  title?: React.ReactNode;
  /** `paper` = merino body; `blue` = brand-blue body with merino text and a sky title bar. */
  variant?: "paper" | "blue";
  /** Dashed border and no shadow: for empty states and "add new" placeholders. */
  dashed?: boolean;
  /** Tilt the window in 3D toward the pointer. Ignored when the user prefers reduced motion. */
  tilt?: boolean;
  /** Elements placed at the right end of the title bar, such as a close button. */
  actions?: React.ReactNode;
  /** Remove the 24px body padding, e.g. when the body starts with a full-bleed image. */
  flush?: boolean;
  children?: React.ReactNode;
  style?: react.CSSProperties;
  className?: string;
  id?: string;
}

export declare const Window: React.ComponentType<WindowProps>;
