import type { ComponentProps } from "react";

export const externalLinkProps = { target: "_blank", rel: "noopener noreferrer" } as const;

export function ExternalLink(props: Omit<ComponentProps<"a">, "target" | "rel">) {
  return <a {...props} {...externalLinkProps} />;
}
