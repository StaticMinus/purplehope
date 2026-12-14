import manifest from "./media-manifest.json";

type Entry = { w: number; h: number; src: string };
const m = manifest as Record<string, Entry>;

export type Media = { src: string; srcSm: string; w: number; h: number; original: string };

/** Resolve a photo by key ("hero-portrait", "blog/shf-tour/3-lagos-chapter-1") or by its
 *  live-site path ("/Images/blog/shf-tour/3-lagos-chapter-1.jpg") to the optimised WebP copies. */
export function media(ref: string): Media {
  const key = ref
    .replace(/^\/?(Images|img)\//i, "")
    .replace(/\.(jpe?g|webp|png)$/i, "")
    .toLowerCase();
  const e = m[key];
  if (!e) {
    if (import.meta.env.DEV) console.warn(`[media] unknown photo: ${ref}`);
    return { src: ref, srcSm: ref, w: 1600, h: 1066, original: ref };
  }
  return { src: `/media/${key}.webp`, srcSm: `/media/${key}-sm.webp`, w: e.w, h: e.h, original: e.src };
}

/** Field photos from the previous build, by their role. */
export const photos = {
  heroPortrait: "hero-portrait",
  trainingCircle: "training-circle",
  groupPhoto: "group-photo",
  podiumSpeaker: "podium-speaker",
  bannerEvent: "banner-event",
  teamGroup: "team-group",
  meetingTable: "meeting-table",
  meetingDiscussion: "meeting-discussion",
  assemblyPurple: "assembly-purple",
  womenPurple: "women-purple",
  microphoneAdvocacy: "microphone-advocacy",
  memberWriting: "member-writing",
  memberSmiling: "member-smiling",
  scholarsTable: "scholars-table",
  scholarsBanner: "scholars-banner",
} as const;

/** Alt text as published on the live site where it existed. */
export const alts: Record<string, string> = {
  "hero-portrait": "A member of the Purple Hope community, smiling with quiet confidence",
  "training-circle": "Members of a Purple Hope chapter seated together in a weekly training session",
  "member-writing": "A Purple Hope member writing during a skills training session",
  "assembly-purple": "Members of Purple Hope gathered in purple and gold for a chapter assembly",
  "podium-speaker": "A Purple Hope leader addressing scholars and partners from the podium",
  "scholars-banner": "Young Scholars and partners holding the Sasakawa Leprosy Initiative partnership banner",
  "scholars-table": "Scholars and partners around the table",
  "team-group": "Scholars, members and partners during a programme session",
  "microphone-advocacy": "Radio advocacy interview",
  "women-purple": "Women leaders in Purple Hope assembly",
  "group-photo": "Back-to-school support",
  "meeting-table": "Chapter leaders meeting",
  "meeting-discussion": "Skills demonstration",
  "banner-event": "Awareness campaign day",
  "member-smiling": "Settlement visit",
};

export const videos = {
  shfTour: {
    src: "/Images/blog/shf-tour/shf-delegation-tour.mp4",
    poster: "/media/video/shf-delegation-tour.webp",
    title: "Official SHF Nationwide Tour & Scholars Decoration (Field Video)",
    duration: "00:45",
    w: 848,
    h: 478,
    story: "shf-delegation-tour",
  },
  scholarsSpeech: {
    src: "/Images/blog/scholars-training/scholars-training-speech.mp4",
    poster: "/media/video/scholars-training-speech.webp",
    title: "Young Scholars Speechcraft & Presentation Session",
    duration: "00:55",
    w: 360,
    h: 640,
    story: "scholars-training",
  },
  resourceMobilization: {
    src: "/Images/blog/resource-mobilization/resource-mobilization-session.mp4",
    poster: "/media/video/resource-mobilization-session.webp",
    title: "State Chapter Leaders Training on Local Resource Mobilization (Session Video)",
    duration: "00:22",
    w: 848,
    h: 478,
    story: "resource-mobilization",
  },
} as const;
