export const UMAMI_WEBSITE_ID =
  process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID ??
  "3dfb6e94-990c-4af7-9f13-9fdd1098082f";

export const DATABUDDY_CLIENT_ID =
  process.env.NEXT_PUBLIC_DATABUDDY_CLIENT_ID ??
  "2783f0ad-018d-4eed-950d-b26e010eefb1";

type DatabuddyProps = Record<string, string | number | boolean>;

declare global {
  interface Window {
    databuddy?: {
      track?: (name: string, properties?: DatabuddyProps) => void;
    };
  }
}

export const trackDatabuddy = (name: string, properties?: DatabuddyProps) => {
  if (typeof window === "undefined") return;
  try {
    window.databuddy?.track?.(name, properties);
  } catch {
    // Analytics must never interrupt user actions.
  }
};
