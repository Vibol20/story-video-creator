import { cn } from "@/lib/utils";

function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("skeleton relative overflow-hidden rounded-[14px] bg-white/5", className)}
      {...props}
    />
  );
}

export { Skeleton };
