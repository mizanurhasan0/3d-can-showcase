"use client";

import Image from "next/image";
import { useState } from "react";
import { socialLinks, type SocialLink } from "@/data/social";
import { u } from "@/lib/units";

const SHARE_TEXT = "NITRO Energy Drink — zero sugar, high intensity.";

/**
 * The four round icons from the design. Each one shares this page.
 * `className` must position it (e.g. `absolute …`) — the "Link copied"
 * message is placed relative to it.
 */
export function SocialShare({ className }: { className?: string }) {
  const [message, setMessage] = useState("");

  const share = async (link: SocialLink) => {
    const url = window.location.href.split("#")[0];

    if (link.shareUrl) {
      window.open(
        link.shareUrl(url, SHARE_TEXT),
        "_blank",
        "noopener,noreferrer,width=640,height=640",
      );
      return;
    }

    // Instagram has no web share link: use the phone share sheet, or copy the link
    if (navigator.share) {
      await navigator.share({ title: "NITRO", text: SHARE_TEXT, url }).catch(() => {});
      return;
    }
    await navigator.clipboard.writeText(url);
    setMessage("Link copied");
    setTimeout(() => setMessage(""), 2000);
  };

  return (
    <div className={className}>
      <ul className="flex items-center gap-24 lg:gap-32">
        {socialLinks.map((link) => (
          <li key={link.network}>
            <button
              type="button"
              onClick={() => share(link)}
              aria-label={link.label}
              title={link.label}
              className="flex size-42 items-center justify-center rounded-full border border-brand transition-[background-color,transform] duration-300 hover:scale-110 hover:bg-brand/15"
            >
              <Image
                src={link.icon}
                alt=""
                width={Math.round(link.iconSize.width)}
                height={Math.round(link.iconSize.height)}
                style={{ width: u(link.iconSize.width), height: u(link.iconSize.height) }}
              />
            </button>
          </li>
        ))}
      </ul>
      <p aria-live="polite" className="absolute inset-x-0 -top-28 text-center fs-14 text-brand">
        {message}
      </p>
    </div>
  );
}
