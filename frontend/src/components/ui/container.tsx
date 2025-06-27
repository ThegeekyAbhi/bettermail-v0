import { cn } from "@/lib/utils";
import React from "react";

export const Container = ({
    className,
    children,
}: {
    className?: string;
    children: React.ReactNode;
}) => (
    <div className={cn("mx-auto w-full max-w-6xl px-4 md:px-6", className)}>
        {children}
    </div>
);
