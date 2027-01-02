import type { ComponentProps } from "react";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";

export const newTabProps = { target: "_blank", rel: "noopener noreferrer" } as const;

export function ExternalLinkIcon() {
  return <ArrowUpRightIcon className="external-link-icon" aria-hidden="true" />;
}

export default function ExternalLink({ children, ...props }: ComponentProps<"a">) {
  return (
    <a {...props} {...newTabProps}>
      {children}
      <ExternalLinkIcon />
    </a>
  );
}
