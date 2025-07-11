import { cn } from '@/lib/utils';

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        'mx-auto grid max-w-7xl grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3', // Better responsive columns
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        'group/bento row-span-1 mb-4 space-y-4 flex flex-col justify-between gap-4 rounded-xl border border-neutral-200 bg-white p-4 shadow-input transition duration-200 hover:shadow-xl dark:border-white/[0.2] dark:bg-black dark:shadow-none overflow-hidden', // Added overflow-hidden
        'mb-4', // Add margin-bottom for gap between items
        className
      )}
    >
      {/* Header section with contained height */}
      <div className="flex-1 min-h-[150px] overflow-hidden"> 
        {header}
      </div>
      
      {/* Content section with better spacing */}
      <div className="transition duration-200 group-hover/bento:translate-x-2 space-y-3">
        {icon && <div className="mb-1">{icon}</div>}
        
        {title && (
          <div className="font-sans font-bold text-neutral-600 dark:text-neutral-200 text-base">
            {title}
          </div>
        )}
        
        {description && (
          <div className="font-sans text-xs font-normal text-neutral-600 dark:text-neutral-300 line-clamp-3"> {/* Added line clamp */}
            {description}
          </div>
        )}
      </div>
    </div>
  );
};