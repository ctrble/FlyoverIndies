import { defineSingleton, defineConfig } from "@content-collections/core";
import { z } from "zod";

const intro = defineSingleton({
  name: "intro",
  filePath: "./src/static-content/intro.md",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    content: z.string(),
  }),
});

const calendar = defineSingleton({
  name: "calendar",
  filePath: "./src/static-content/calendar.md",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    content: z.string(),
  }),
});

const aboutUs = defineSingleton({
  name: "about-us",
  filePath: "./src/static-content/about-us.md",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    content: z.string(),
  }),
});

const gameMakingResources = defineSingleton({
  name: "game-making-resources",
  filePath: "./src/static-content/game-making-resources.md",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    content: z.string(),
  }),
});

const storeInfo = defineSingleton({
  name: "store-info",
  filePath: "./src/static-content/store-info.md",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    content: z.string(),
  }),
});

const otherCommunities = defineSingleton({
  name: "other-communities",
  filePath: "./src/static-content/other-communities.md",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    content: z.string(),
  }),
});

export default defineConfig({
  content: [intro, calendar, aboutUs, gameMakingResources, storeInfo, otherCommunities],
});
