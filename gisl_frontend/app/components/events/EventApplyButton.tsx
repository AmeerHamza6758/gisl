import Button, { type ButtonSize } from "../Button";
import { ROUTES } from "@/lib/routes";

interface EventApplyButtonProps {
  eventSlug?: string | null;
  size?: ButtonSize;
}

export default function EventApplyButton({ eventSlug, size = "md" }: EventApplyButtonProps) {
  if (!eventSlug) {
    return (
      <Button variant="primary" size={size} showIcon={false} disabled>
        Coming soon
      </Button>
    );
  }

  return (
    <Button variant="primary" size={size} iconPosition="right" href={ROUTES.eventPackages(eventSlug)}>
      Apply Now
    </Button>
  );
}
