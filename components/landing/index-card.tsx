import type { CSSProperties, ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/**
 * A ruled library index card: heading above the red rule, typed body on the
 * blue ruling below, punched hole at the foot. Built on the shadcn `Card`;
 * the `.cat-card` rules in `catalog.css` replace its look.
 */
export function IndexCard({
  heading,
  aside,
  children,
  className,
  style,
}: {
  heading: ReactNode;
  /** Sits at the right end of the heading line (a tag, a stamp). */
  aside?: ReactNode;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <Card className={cn("cat-card", className)} style={style}>
      <div className="cat-card-head">
        <div className="min-w-0 truncate">{heading}</div>
        {aside}
      </div>
      {children ? <div className="cat-card-body">{children}</div> : null}
    </Card>
  );
}
