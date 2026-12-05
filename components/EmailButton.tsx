"use client";
import { profile } from "@/lib/data";

export default function EmailButton({ className = "" }: { className?: string }) {
  const open = () => {
    const url =
      "https://mail.google.com/mail/?view=cm&fs=1&to=" +
      encodeURIComponent(profile.email) +
      "&su=" +
      encodeURIComponent("Hello Aditya, I saw your portfolio");
    window.open(url, "_blank", "noopener,noreferrer");
  };
  return (
    <button type="button" onClick={open} className={className}>
      Email me
    </button>
  );
}