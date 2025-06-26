"use client";

import { MagicCard } from "@/components/magicui/magic-card";
import { cn } from "@/lib/utils";
import { useTheme } from "next-themes";
import { type ReactNode } from "react";

interface ThemedMagicCardProps {
    children: ReactNode;
    className?: string;
    gradientSize?: number;
    gradientColor?: string;
}

export function ThemedMagicCard({
    children,
    className,
    gradientSize = 250,
    gradientColor,
}: ThemedMagicCardProps) {
    const { theme } = useTheme();

    const defaultGradientColor =
        gradientColor || (theme === "dark" ? "#262626" : "#D9D9D955");

    return (
        <MagicCard
            gradientColor={defaultGradientColor}
            gradientSize={gradientSize}
            className={cn(
                "relative flex w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-lg border bg-background p-6 shadow-sm transition-shadow duration-300 hover:shadow-xl",
                className,
            )}
        >
            {children}
        </MagicCard>
    );
}
