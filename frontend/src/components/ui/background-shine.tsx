"use client";
import { cn } from "@/lib/utils";
import React from "react";

interface BackgroundShineProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
}

const BackgroundShine = React.forwardRef<
    HTMLDivElement,
    BackgroundShineProps
>(({ children, className, ...props }, ref) => {
    return (
        <div
            ref={ref}
            {...props}
            className={cn(
                "group relative w-full cursor-pointer overflow-hidden rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900",
                className,
            )}
        >
            {children}
            <div className="pointer-events-none absolute inset-0 -z-10 h-full w-full overflow-hidden rounded-xl">
                <span className="absolute inset-0 z-10 h-full w-full bg-white/90 transition-all duration-1000 group-hover:bg-white/80 dark:bg-neutral-900/90 dark:group-hover:bg-neutral-900/80" />
                <span className="absolute inset-[-200%] z-30 h-[200%] w-[200%] rotate-[-25deg] scale-150 bg-gradient-to-br from-transparent from-50% to-white to-50% opacity-0 transition-all duration-700 group-hover:opacity-100 dark:to-neutral-800" />
            </div>
        </div>
    );
});

BackgroundShine.displayName = "BackgroundShine";

export default BackgroundShine;
