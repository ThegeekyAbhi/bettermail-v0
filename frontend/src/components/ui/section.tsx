import { cn } from "@/lib/utils";
import React from "react";

export const Section = ({
    id,
    className,
    children,
}: {
    id?: string;
    className?: string;
    children: React.ReactNode;
}) => (
    <section id={id} className={cn("py-16 md:py-24", className)}>
        {children}
    </section>
);
