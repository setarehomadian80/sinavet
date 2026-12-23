import Navigation from "@/features/DesktopNavigation/components/Navigation";
import AnnouncementBar from "./AnnouncementBar";
import DesktopHeader from "./DesktopHeader";
import { Suspense } from "react";

import MobileHeader from "./MobileHeader";

export default function Header() {
  return (
    <div className="w-full " dir="rtl">
      <AnnouncementBar />
      <DesktopHeader />
      <MobileHeader />
      <Suspense fallback={<div className="h-14" />}>
        <Navigation />
      </Suspense>
    </div>
  );
}
