"use client";

import { Card } from "@/components/ui/card";
import { StatBlock } from "./StatBlock";
import { OverviewCard } from "./OverviewCard";
import { DonationChart } from "./DonationChart";
import { SocialPost } from "./SocialPost";
import { MainSidebar } from "./MainSidebar";
import {
  DashboardFilters,
  LocationOption,
  RangeOption,
} from "./DashboardFilters";
import { TopNavBar } from "./TopNavBar";
import { SuggestionsCard } from "./SuggestionsCard";
import { useState } from "react";
import dashboardOverview from "@/data/dashboardOverview.json";
import socialPosts from "@/data/socialPosts.json";
import suggestions from "@/data/suggestions.json";

export function DashboardLayout() {
  const [selectedLocation, setSelectedLocation] =
    useState<LocationOption>("All");
  const [selectedRange, setSelectedRange] = useState<RangeOption>("QTR");

  return (
    <div className="min-h-full">
      {/* Replace the existing header with TopNavBar */}
      <TopNavBar />

      <div className="grid grid-cols-[280px_1fr] h-screen">
        {/* Left Navigation */}
        <nav className="bg-white" arial-label="Main navigation">
          <MainSidebar />
        </nav>

        {/* Main Content Area */}
        <main className="p-4 bg-gray-50" id="main-content">
          <div className="mt-2 mb-6">
            {/* Add DashboardFilters here */}
            <DashboardFilters
              selectedLocation={selectedLocation}
              selectedRange={selectedRange}
              onLocationChange={(location) => setSelectedLocation(location)}
              onRangeChange={(range) => setSelectedRange(range)}
            />
          </div>
          <div className="grid grid-cols-[350px_1fr] grid-rows-6 gap-4">
            {/* Left side */}

            <div className="flex flex-col">
              {/* Display all Overview Cards from dashboardOverview.json */}
              <Card className="py-4 mb-4 gap-0">
                <h2 className="text-lg font-medium ml-4" id="Overview section">
                  Overview
                </h2>
                <ul className="list-none" aria-labelledby="overview-section">
                  {dashboardOverview.map((overview) => (
                    <li
                      key={overview.id}
                      className="border-b border-slate-200 pt-4 pb-4 last:border-b-0"
                    >
                      <OverviewCard key={overview.id} id={overview.id} />
                    </li>
                  ))}
                </ul>
              </Card>

              <Card className="py-4 gap-0">
                <h2
                  className="text-lg font-semibold ml-4 mb-4"
                  id="growth-suggestions"
                >
                  Growth Suggestions
                </h2>
                <p className="ml-4 mr-4 mb-8">
                  We’ve generated ideas based on your current activity to boost
                  your impact.
                </p>
                <ul className="list-none border-t-1 border-slate-200">
                  {suggestions.map((suggestion) => (
                    <li
                      key={suggestion.id}
                      className="border-b border-slate-200 pt-4 pb-4 last:border-b-0"
                    >
                      <SuggestionsCard key={suggestion.id} id={suggestion.id} />
                    </li>
                  ))}
                </ul>
              </Card>
            </div>
            <div className="flex flex-col">
              {/* Stats Grid */}

              <div
                className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4"
                role="region"
                aria-label="Performance metrics"
              >
                <StatBlock id="meals-donated" />
                <StatBlock id="teams-sponsored" />
                <StatBlock id="volunteer-hours" />
                <StatBlock id="local-events" />
                <StatBlock id="employee-volunteering" />
                <StatBlock id="school-programs" />
              </div>

              {/* Donation Trends Chart */}
              <div
                className="mb-4"
                role="figure"
                aria-label="Donation trends chart"
              >
                <DonationChart />
              </div>

              {/* Social Posts - replaced with SocialPost components */}

              <div
                className=" flex gap-4"
                aria-labelledby="social-posts-heading"
              >
                {socialPosts.map((post) => (
                  <SocialPost
                    key={post.id}
                    title={post.title}
                    content={post.content}
                    image={post.image}
                    altText={post.altText}
                  />
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
