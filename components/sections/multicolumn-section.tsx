import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Section, type SectionTone, type SectionSpacing } from '@/components/sections/section';
import { SectionHeader } from '@/components/sections/section-header';

export interface MulticolumnItem {
  icon?: LucideIcon;
  title: string;
  body?: string;
}

export interface MulticolumnSectionProps {
  heading?: string;
  eyebrow?: string;
  intro?: string;
  items: readonly MulticolumnItem[];
  columns?: 2 | 3 | 4;
  tone?: SectionTone;
  spacing?: SectionSpacing;
  align?: 'left' | 'center';
  headingId?: string;
  className?: string;
}

const columnsClassName: Record<2 | 3 | 4, string> = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-3',
  4: 'grid-cols-2 lg:grid-cols-4',
};

/**
 * Evenly-weighted column band — assurances, delivery facts, "how it works".
 *
 * Built on the ported Saleor section primitives.
 */
export function MulticolumnSection({
  heading,
  eyebrow,
  intro,
  items,
  columns = 3,
  tone = 'default',
  spacing = 'md',
  align = 'left',
  headingId = 'multicolumn-heading',
  className,
}: MulticolumnSectionProps) {
  if (items.length === 0) {
    return null;
  }

  const isInverse = tone === 'inverse';

  return (
    <Section
      tone={tone}
      spacing={spacing}
      className={className}
      aria-labelledby={heading ? headingId : undefined}
    >
      <SectionHeader
        id={headingId}
        eyebrow={eyebrow}
        heading={heading}
        intro={intro}
        align={align}
        className="mb-10"
      />
      <ul className={cn('grid list-none gap-8', columnsClassName[columns])}>
        {items.map(({ icon: Icon, title, body }) => (
          <li key={title} className="flex flex-col gap-3">
            {Icon ? (
              <Icon
                className={cn('h-5 w-5', isInverse ? 'text-inverse' : 'text-foreground')}
                aria-hidden="true"
              />
            ) : null}
            <p className={cn('font-medium', isInverse ? 'text-background' : 'text-foreground')}>
              {title}
            </p>
            {body ? (
              <p
                className={cn(
                  'text-pretty text-sm',
                  isInverse ? 'text-inverse-subtle' : 'text-muted-foreground',
                )}
              >
                {body}
              </p>
            ) : null}
          </li>
        ))}
      </ul>
    </Section>
  );
}
