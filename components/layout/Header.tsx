"use client";

import { usePathname } from "next/navigation";
import { ChevronRight, Search, Bell } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export function Header() {
  const pathname = usePathname();

  // Create breadcrumbs based on pathname
  const segments = pathname.split("/").filter(Boolean);

  return (
    <header className="h-16 bg-primary border-b border-secondary flex items-center justify-between px-4 sm:px-6 lg:px-8 mt-16 lg:mt-0 transition-colors z-20">
      {/* Breadcrumb */}
      <div className="flex items-center text-sm">
        <span className="font-medium text-tertiary hover:text-secondary cursor-pointer transition-colors">
          Dashboard
        </span>
        {segments.slice(1).map((segment, index) => {
          const isLast = index === segments.slice(1).length - 1;
          const formattedSegment = segment.charAt(0).toUpperCase() + segment.slice(1);

          return (
            <div key={segment} className="flex items-center">
              <ChevronRight className="w-4 h-4 text-quaternary mx-1" />
              <span
                className={`font-medium transition-colors ${isLast ? "text-primary" : "text-tertiary hover:text-secondary cursor-pointer"
                  }`}
              >
                {formattedSegment}
              </span>
            </div>
          );
        })}
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4">

        <ThemeToggle />
        <button className="relative p-2 text-tertiary hover:text-secondary hover:bg-secondary_hover rounded-md transition-colors">
        </button>
      </div>
    </header>
  );
}
