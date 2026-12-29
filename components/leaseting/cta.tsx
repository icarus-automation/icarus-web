import { Mail } from "lucide-react";
import { leasetingCta, messengerHref } from "@/content/leaseting";
import { site } from "@/content/site";
import { Button } from "@/components/ui/button";
import { MessengerIcon } from "@/components/icons/messenger";
import { cn } from "@/lib/utils";

/**
 * The Messenger button, the email button, and the reply time. It is one
 * component so the label, the prefilled message, and the reply time are the same
 * everywhere on the page.
 */
export function LeasetingCta({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={className}>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Button
          href={messengerHref}
          size="lg"
          variant={dark ? "inverse" : "primary"}
          className={cn("px-7", dark && "hover:bg-blueprint-tint")}
        >
          <MessengerIcon className="size-5" />
          {leasetingCta.messenger}
        </Button>
        <Button
          href={`mailto:${site.email}`}
          size="lg"
          variant="secondary"
          className={cn(
            "px-7",
            dark &&
              "border-white/35 bg-transparent text-white hover:border-white",
          )}
        >
          <Mail className="size-5" strokeWidth={1.75} />
          {leasetingCta.email}
        </Button>
      </div>
      <p className={cn("mt-3.5 text-sm", dark ? "text-white/80" : "text-ink-mid")}>
        {leasetingCta.replyTime}
      </p>
    </div>
  );
}
