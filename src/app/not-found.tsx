import Link from "next/link";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/empty-state";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4">
      <EmptyState
        title="404 — Page Not Found"
        description="The page or division you are looking for does not exist or has been moved."
        icon={<Compass className="w-8 h-8 text-primary" />}
        action={{
          label: "Return to Homepage",
          href: "/",
          variant: "primary",
        }}
      />
    </div>
  );
}

