import { ViewTransition } from "react";

export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition name="portfolio-page" share="auto" default="none">
      <div className="route-content w-full">{children}</div>
    </ViewTransition>
  );
}
