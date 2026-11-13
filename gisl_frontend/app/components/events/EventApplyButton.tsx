import Button, { type ButtonSize } from "../Button";
import { ROUTES } from "@/lib/routes";

interface EventApplyButtonProps {
  eventSlug?: string | null;
  applicationsOpen?: boolean;
  size?: ButtonSize;
}

export default function EventApplyButton({ eventSlug, applicationsOpen = true, size = "md" }: EventApplyButtonProps) {
  if (!eventSlug || !applicationsOpen) {
    return (
      <Button variant="primary" size={size} showIcon={false} disabled>
        {eventSlug ? "Applications closed" : "Coming soon"}
      </Button>
    );
  }

  return (
    <Button variant="primary" size={size} iconPosition="right" href={ROUTES.eventPackages(eventSlug)}>
      Apply Now
    </Button>
  );
}
