// Only low-cardinality categories. Never accept a URL, a user ID or form fields.
const dimensions = {
  action: ["view", "quote_open", "review", "sent", "play"],
  page: ["home", "portfolio"],
  locale: ["pt", "en"],
  screen: ["mobile", "desktop"],
  source: [
    "general",
    "plan",
    "gilmara",
    "episoden",
    "solfermig",
    "olare",
    "drika",
    "mudhut",
    "classic",
    "straydogs",
    "reformer",
    "flowers",
    "pilates",
    "pipo",
    "dolphin",
    "acai",
    "chuco",
    "dedinho",
    "sorriso",
    "fio",
    "red",
  ],
  service: ["clips", "motion", "undecided"],
  startup: ["na", "under_1s", "1_to_3s", "over_3s"],
  deadline: ["na", "specified", "exploring"],
} as const;

export type EventData = {
  [K in keyof typeof dimensions]: (typeof dimensions)[K][number];
};

export function isEventData(input: unknown): input is EventData {
  if (!input || typeof input !== "object") return false;
  const keys = Object.keys(dimensions) as (keyof EventData)[];
  return (
    Object.keys(input).length === keys.length &&
    keys.every((key) => {
      const value = (input as Record<string, unknown>)[key];
      return (
        typeof value === "string" &&
        (dimensions[key] as readonly string[]).includes(value)
      );
    })
  );
}

export function recordEvent(
  data: Pick<EventData, "action" | "locale" | "source"> &
    Partial<Pick<EventData, "service" | "startup" | "deadline">>,
) {
  if (
    navigator.doNotTrack === "1" ||
    ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl)
  )
    return;
  const event: EventData = {
    page: window.location.pathname === "/portfolio" ? "portfolio" : "home",
    screen: window.matchMedia("(max-width: 760px)").matches
      ? "mobile"
      : "desktop",
    service: "undecided",
    startup: "na",
    deadline: "na",
    ...data,
  };
  if (!isEventData(event)) return;
  void fetch("/api/journey", {
    method: "POST",
    body: JSON.stringify(event),
    headers: { "Content-Type": "application/json" },
    credentials: "omit",
    referrerPolicy: "no-referrer",
    keepalive: true,
  }).catch(() => undefined);
}
