"use client";

import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, MapPin, CalendarRange, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export type LocationOption =
  | "All"
  | "Uptown"
  | "Bishop Arts"
  | "Parks at Legacy"
  | "Cedar Hill";
export type RangeOption = "Year" | "Month" | "QTR";

interface DashboardFiltersProps {
  selectedLocation: LocationOption;
  selectedRange: RangeOption;
  onLocationChange: (location: LocationOption) => void;
  onRangeChange: (range: RangeOption) => void;
}

export function DashboardFilters({
  selectedLocation = "All",
  selectedRange = "QTR",
  onLocationChange,
  onRangeChange,
}: DashboardFiltersProps) {
  const locations: LocationOption[] = [
    "All",
    "Uptown",
    "Bishop Arts",
    "Parks at Legacy",
    "Cedar Hill",
  ];

  const ranges: RangeOption[] = ["Year", "Month", "QTR"];

  return (
    <div
      className="w-full py-3 flex items-center justify-between"
      role="toolbar"
      aria-label="Dashboard filters"
    >
      <div className="max-w-screen-xl flex flex-wrap items-center justify-start gap-4">
        {/* Location filter */}
        <div className="flex items-center">
          <DropdownMenu>
            <DropdownMenuTrigger
              className="flex items-center text-sm px-3 py-1.5 rounded-md border border-neutral-200 hover:bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-1"
              aria-label={`Select location, currently ${selectedLocation}`}
            >
              <MapPin className="w-4 h-4 mr-1" aria-hidden="true" />{" "}
              <span className="text-brand-black font-medium mr-2">
                Location
              </span>
              <span> {selectedLocation}</span>
              <ChevronDown className="ml-2 w-4 h-4" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-[200px]">
              {locations.map((location) => (
                <DropdownMenuItem
                  key={location}
                  onClick={() => onLocationChange(location)}
                  className={`text-sm cursor-pointer ${
                    selectedLocation === location
                      ? "font-medium text-brand bg-blue-50"
                      : "text-neutral-700"
                  }`}
                  aria-current={
                    selectedLocation === location ? "true" : "false"
                  }
                >
                  {location}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Range filter */}
        <div className="flex items-center">
          <DropdownMenu>
            <DropdownMenuTrigger
              className="flex items-center text-sm px-3 py-1.5 rounded-md border border-neutral-200 hover:bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-1"
              aria-label={`Select date range, currently ${selectedRange}`}
            >
              <CalendarRange className="w-4 h-4 mr-1" aria-hidden="true" />
              <span className="text-brand-black font-medium mr-2">Range</span>
              <span>{selectedRange}</span>
              <ChevronDown className="ml-2 w-4 h-4" aria-hidden="true" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-[120px]">
              {ranges.map((range) => (
                <DropdownMenuItem
                  key={range}
                  onClick={() => onRangeChange(range)}
                  className={`text-sm cursor-pointer ${
                    selectedRange === range
                      ? "font-medium text-brand bg-blue-50"
                      : "text-neutral-700"
                  }`}
                  aria-current={selectedRange === range ? "true" : "false"}
                >
                  {range}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Button aria-label="Add new campaign">
          <Plus aria-hidden="true" /> Add Campaign
        </Button>
      </div>
    </div>
  );
}
