import type { GalleryItem } from "@/lib/types";

// ─────────────────────────────────────────────────────────────────────────────
//  Your design gallery. Put images in /public/gallery/ and set image.src.
//  Add width and height (in pixels) so the layout doesn't jump while loading.
//
//  kind must be one of: "Personal concept", "Practice", "Client project".
//  Label honestly. Fan art or work inspired by an artist is a "Personal concept",
//  never a collaboration.
// ─────────────────────────────────────────────────────────────────────────────

export const gallery: GalleryItem[] = [
  {
    id: "gkash-app",
    title: "Gkash app screens",
    kind: "Client project",
    medium: "Figma",
    context: "Onboarding, PIN sign-in and lessons for a financial literacy app for Kenyan users. These are the original designs; the product's interface has since been updated.",
    image: {
      src: "/gallery/gkash-screens.jpg",
      alt: "Gkash app screens showing account creation, PIN setup, login and lessons",
      width: 734,
      height: 543,
    },
  },
  {
    id: "piece-2",
    title: "TODO: Title",
    kind: "Practice",
    medium: "UI concept",
    context: "TODO: One line on the idea behind it.",
    image: { alt: "TODO: Describe the design" },
  },
  {
    id: "piece-3",
    title: "TODO: Title",
    kind: "Personal concept",
    medium: "Visual experiment",
    context: "TODO: One line on the idea behind it.",
    image: { alt: "TODO: Describe the design" },
  },
  {
    id: "piece-4",
    title: "TODO: Title",
    kind: "Practice",
    medium: "Canva",
    context: "TODO: One line on the idea behind it.",
    image: { alt: "TODO: Describe the design" },
  },
  {
    id: "piece-5",
    title: "TODO: Title",
    kind: "Personal concept",
    medium: "UI concept",
    context: "TODO: One line on the idea behind it.",
    image: { alt: "TODO: Describe the design" },
  },
  {
    id: "piece-6",
    title: "TODO: Title",
    kind: "Practice",
    medium: "Visual experiment",
    context: "TODO: One line on the idea behind it.",
    image: { alt: "TODO: Describe the design" },
  },
];
