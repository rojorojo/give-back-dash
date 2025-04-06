"use client";

import React from "react";
import { Menu, Search, Bell, HelpCircle, Square } from "lucide-react";
import { Icon } from "@/app/dashboard/components/Icon";

interface TopNavBarProps {
  userName?: string;
}

export function TopNavBar({ userName = "Cluck'em Up" }: TopNavBarProps) {
  return (
    <header
      className="w-full bg-white border-b border-neutral-200 py-3 px-4 flex items-center justify-between"
      role="banner"
    >
      {/* Skip link for keyboard users */}
      <div className="sr-only focus-within:not-sr-only focus-within:absolute focus-within:z-50 focus-within:bg-white focus-within:p-4 focus-within:shadow-md">
        <a
          href="#main-content"
          className="text-brand focus:outline-none focus:ring-2 focus:ring-brand px-4 py-2 rounded-md"
        >
          Skip to main content
        </a>
      </div>
      {/* Left Section */}
      <div
        className="flex items-center gap-3"
        role="navigation"
        aria-label="Main"
      >
        <button
          className="p-2 rounded-md hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-1"
          aria-label="Open menu"
          aria-expanded="false"
          aria-controls="main-menu"
        >
          <Menu className="w-5 h-5 text-neutral-700" aria-hidden="true" />
        </button>
        <span
          className="text-lg font-semibold text-neutral-900"
          id="site-title"
        >
          Give Back
        </span>
      </div>

      {/* Center Section */}
      <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center">
        <div
          className="w-8 h-8 flex items-center justify-center"
          aria-hidden="true"
        >
          <Icon
            name="square"
            alt="Square company logo"
            className="w-6 h-6 text-brand-black"
          />
        </div>
      </div>

      {/* Right Section */}
      <nav aria-label="User actions" className="flex items-center gap-4">
        <button
          className="p-2 rounded-md hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-1"
          aria-label="Search the applications"
        >
          <Search className="w-5 h-5 text-brand-black" aria-hidden="true" />
        </button>
        <button
          className="p-2 rounded-md hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-1"
          aria-label="View notifications"
        >
          <Bell className="w-5 h-5 text-brand-black" aria-hidden="true" />
        </button>
        <button
          className="p-2 rounded-md hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-1"
          aria-label="Get help"
        >
          <HelpCircle className="w-5 h-5 text-brand-black" aria-hidden="true" />
        </button>
        <span
          className="text-sm font-medium text-brand-black hidden sm:block"
          id="user-name"
        >
          {userName}
        </span>
      </nav>
    </header>
  );
}
