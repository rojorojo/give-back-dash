"use client";

import * as React from "react";
import { ChevronRight, Edit2 } from "lucide-react";
import * as Icons from "lucide-react";
import { Button } from "@/components/ui/button";
import { Icon } from "./Icon";
import { cn } from "@/lib/utils";
import navigationData from "@/data/navigation.json";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
} from "@/components/ui/sidebar";

type LucideIcon = React.ElementType;

// Function to dynamically get Lucide icon from string name
const getIcon = (iconName: string): LucideIcon => {
  // Convert kebab-case to PascalCase for Lucide icons
  const iconKey = iconName
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");

  // Default to a circle icon if the requested icon isn't found
  return (Icons as any)[iconKey] || Icons.Circle;
};

interface MainSidebarProps {
  className?: string;
}

export function MainSidebar({ className }: MainSidebarProps) {
  // Items that should display right arrow indicators
  const itemsWithSubmenu = ["Banking", "Payments", "Settings", "More tools"];

  return (
    <SidebarProvider defaultOpen={true}>
      <Sidebar
        variant="inset"
        className={cn("border-r border-neutral-200 bg-white", className)}
      >
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel className="flex justify-between items-center text-sm font-semibold h-12">
              <h3>Tools</h3>

              <SidebarGroupAction asChild>
                <Button
                  className="text-sm text-brand hover:bg-transparent"
                  aria-label="Edit tools"
                  variant={"link"}
                  size="sm"
                >
                  Edit
                </Button>
              </SidebarGroupAction>
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {navigationData.map((item: { label: string; icon: string }) => {
                  const IconComponent = getIcon(item.icon);
                  const isActive = item.label === "Give Back";
                  const hasSubmenu = itemsWithSubmenu.includes(item.label);

                  return (
                    <SidebarMenuItem key={item.label}>
                      <SidebarMenuButton
                        isActive={isActive}
                        className={cn(
                          "flex justify-between h-12 text-base font-medium focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-1",
                          isActive &&
                            "data-[active=true]:bg-slate-200 data-[active=true]:text-brand font-medium"
                        )}
                      >
                        <span className="flex items-center gap-2">
                          {isActive ? (
                            <svg
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              stroke="currentColor"
                              className="text-brand mr-4"
                            >
                              <path d="M19 14C20.49 12.54 22 10.79 22 8.5C22 7.04131 21.4205 5.64236 20.3891 4.61091C19.3576 3.57946 17.9587 3 16.5 3C14.74 3 13.5 3.5 12 5C10.5 3.5 9.26 3 7.5 3C6.04131 3 4.64236 3.57946 3.61091 4.61091C2.57946 5.64236 2 7.04131 2 8.5C2 10.8 3.5 12.55 5 14L12 21L19 14Z" />
                              <path d="M12 5L9.04001 7.96C8.83683 8.16171 8.67557 8.40162 8.56553 8.66593C8.45549 8.93023 8.39883 9.2137 8.39883 9.5C8.39883 9.7863 8.45549 10.0698 8.56553 10.3341C8.67557 10.5984 8.83683 10.8383 9.04001 11.04C9.86001 11.86 11.17 11.89 12.04 11.11L14.11 9.21C14.6289 8.73919 15.3044 8.47839 16.005 8.47839C16.7056 8.47839 17.3812 8.73919 17.9 9.21L20.86 11.87" />
                              <path d="M18 15L16 13" />
                              <path d="M15 18L13 16" />
                            </svg>
                          ) : (
                            <IconComponent className="h-6 w-6 mr-4" />
                          )}
                          <span>{item.label}</span>
                        </span>
                        {hasSubmenu && (
                          <ChevronRight className="h-6 w-6 text-brand-black" />
                        )}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  );
}
