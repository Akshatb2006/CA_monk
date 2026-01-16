import * as React from "react";
import { cn } from "@/lib/utils";

const Skeleton = React.memo(({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
    <div className={cn("animate-pulse rounded-md bg-muted", className)} {...props} />
));
Skeleton.displayName = "Skeleton";

export { Skeleton };
