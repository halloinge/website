import { ClockCountdownIcon } from "@phosphor-icons/react/ssr";
import type { ComponentProps } from "react";
import { Callout } from "fumadocs-ui/components/callout";

type Props = ComponentProps<typeof Callout>;

export function DocsCallout({ className, ...props }: Props) {
  return <Callout role="note" {...props} className={`docs-callout ${className ?? ""}`} />;
}

export function YoloNotice({ children }: Pick<Props, "children">) {
  return (
    <DocsCallout
      type="warning"
      title="YOLO will soon move to legacy status"
      icon={<ClockCountdownIcon className="docs-notice-icon" size={24} weight="duotone" aria-hidden />}
    >
      {children}
    </DocsCallout>
  );
}

export function LegacySoon() {
  return <span className="docs-legacy-soon">Legacy soon</span>;
}
