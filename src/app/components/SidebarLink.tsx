"use client";

import React from "react";

interface Props {
  label: string;
  active?: boolean;
  onClick?: () => void;
}

export default function SidebarLink({ label, active, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full text-left px-4 lg:px-5 py-3 flex items-center gap-3 transition rounded-r-full cursor-pointer text-sm lg:text-base ${
        active
          ? "bg-white/20 text-white font-semibold"
          : "text-white/90 hover:bg-white/10"
      }`}
    >
      <span className="truncate">{label}</span>
    </button>
  );
}


