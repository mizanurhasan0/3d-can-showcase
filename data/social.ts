export type SocialNetwork = "facebook" | "instagram" | "x" | "linkedin";

export type SocialLink = {
  network: SocialNetwork;
  label: string;
  /** Icon exported from Figma, in /public/icons */
  icon: string;
  /** Icon size inside the 42px circle, as in the design */
  iconSize: { width: number; height: number };
  /**
   * Builds the share URL for the current page.
   * `null` = the network has no web share link (Instagram) → copy link instead.
   */
  shareUrl: ((pageUrl: string, text: string) => string) | null;
};

const enc = encodeURIComponent;

/** Same order as the Figma social row. */
export const socialLinks: SocialLink[] = [
  {
    network: "facebook",
    label: "Share on Facebook",
    icon: "/icons/facebook.svg",
    iconSize: { width: 24, height: 24 },
    shareUrl: (url) => `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`,
  },
  {
    network: "instagram",
    label: "Copy link for Instagram",
    icon: "/icons/instagram.svg",
    iconSize: { width: 20, height: 20 },
    shareUrl: null,
  },
  {
    network: "x",
    label: "Share on X",
    icon: "/icons/x.svg",
    iconSize: { width: 18.25, height: 19.5 },
    shareUrl: (url, text) => `https://x.com/intent/post?url=${enc(url)}&text=${enc(text)}`,
  },
  {
    network: "linkedin",
    label: "Share on LinkedIn",
    icon: "/icons/linkedin.svg",
    iconSize: { width: 24, height: 24 },
    shareUrl: (url) => `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`,
  },
];
