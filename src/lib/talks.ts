import type { CalendarEvent } from "./events";

/**
 * The slides for the club's Wednesday 8B talks. They are Google Slides that anyone with the link
 * can view. `date` ties a deck to its event in the calendar; leave it out until the talk has one.
 */
export type Talk = {
  n: number;
  title: string;
  id: string;
  date?: string;
  /** The title broken into lines the way the deck's cover does it, to stay clear of the picture. */
  cover?: string;
};

/** Google Slides, open to anyone with the link. */
export const slidesUrl = (t: Talk) => `https://docs.google.com/presentation/d/${t.id}/preview`;

export const TALKS: Talk[] = [
  {
    n: 1,
    title: "How a Car Drives Itself",
    id: "1kSPYwkzFi2tKLyeh9WeQtFcTD0RqA2leuJSr3pufIkE",
    date: "2026-10-21",
  },
  {
    n: 2,
    title: "Seeing with Lidar",
    id: "1wzvfEOQU6yAObYkvP91f6L_KXaMlZTwV9ovbVlOl6YY",
    date: "2026-10-28",
  },
  {
    n: 3,
    title: "Steering by Error",
    id: "1rMK44vTLIhC8T8JfGHeQB9YC3vJKf9m5ME0AHQDb-4Q",
    date: "2026-11-11",
    cover: "Steering\nby Error",
  },
  {
    n: 4,
    title: "Where Am I?",
    id: "1QZWT6qiNrdxRlvxnAn4wgl52Uoiog1V0hilPbKm3JZU",
    date: "2026-11-18",
  },
  {
    n: 5,
    title: "How the Car's Programs Talk",
    id: "1CYNpXCQCFLkplV3HlUhVFyKQiWu2mmRZryJ7acwdMCI",
    date: "2026-11-23",
    cover: "How the Car's\nPrograms Talk",
  },
  {
    n: 6,
    title: "The Fastest Way Around",
    id: "17_bGXadFhLus9Uf1NOxCX5V2hCibkwHxG7XZm_ZC7Ag",
    date: "2026-12-02",
    cover: "The Fastest\nWay Around",
  },
  {
    n: 7,
    title: "Teaching a Car to Drive",
    id: "1rbS1jTG_dHVUneCyuFTpoebgpwsqOHw8WXR3s7d7vBk",
    date: "2026-12-09",
    cover: "Teaching a\nCar to Drive",
  },
  {
    n: 8,
    title: "Before You Build",
    id: "1dKWRDVPQa3BJHAEx2zJ99uN50Bmke6rJcrHiWOMjezU",
    date: "2026-12-16",
  },
  {
    n: 9,
    title: "Git and Working as a Team",
    id: "1HxQaH6ca4epKsxwS2ndnj8lSahK10VrVxv2hLQoczMQ",
    date: "2027-01-06",
    cover: "Git and Working\nas a Team",
  },
  {
    n: 10,
    title: "CAD and 3D Printing",
    id: "1efwfij-ydI01JL5YahDXBkR6nQ0h7xXRyvP3A7wN4as",
    date: "2027-01-13",
    cover: "CAD and\n3D Printing",
  },
  {
    n: 11,
    title: "How Our Circuit Boards Work",
    id: "1NeCvviZF4erxcMxzS091ztUu-CnK1UHIX8TV2-7nIto",
    date: "2027-01-20",
    cover: "How Our\nCircuit\nBoards\nWork",
  },
  {
    n: 12,
    title: "Cameras and Object Detection",
    id: "11E_qNg-TlkHRPt5eekSGJOHmqCbRmdNgOGcS4ZYjxmw",
    date: "2027-01-27",
  },
  {
    n: 13,
    title: "Simulators and Testing",
    id: "1RsuW7Y-9rzINPWVUxS8BReMBeSaOPyVBiI38rIj02NM",
    date: "2027-02-03",
  },
  {
    n: 14,
    title: "Building Car 1 v2",
    id: "11Gh7n_ZR8jqqaIN5ScKsrmOSiy9h8Yzt1AVdRNbv8G4",
    date: "2027-02-10",
    cover: "Building\nCar 1 v2",
  },
  {
    n: 15,
    title: "Overtaking and Race Strategy",
    id: "1wKe5FqOdtowSS_bqPerr7XRowIY_W1WlOqfhLhtot8c",
    date: "2027-02-17",
    cover: "Overtaking and\nRace Strategy",
  },
  {
    n: 16,
    title: "Reading a Research Paper",
    id: "1KPksZgch2BwwqJiYFhiCG6Ph3SGT1BIdljjbujTbHb4",
    date: "2027-02-24",
    cover: "Reading a\nResearch Paper",
  },
  {
    n: 17,
    title: "Solder It",
    id: "1NLb8cHBSM4GxXg72risLZSKugfiyaTCoHFZk9zJlM_I",
    cover: "Solder\nIt",
  },
  {
    n: 18,
    title: "What Makes It Go",
    id: "1mQI8VJwfGOPf6qEIHf6UhmxW4bq2mZJs0zmUBPG43I8",
    cover: "What Makes\nIt Go",
  },
  { n: 19, title: "Race Day", id: "1vaeervbpchlfPVQDZYUcA1s4zD-e8qaggqeOg_jKNVc" },
  { n: 20, title: "Hold On", id: "1CQ1sPTsLmM9GkejSunv0hVXMDFIpCiT-uIRHEOLHyXA" },
  {
    n: 21,
    title: "Talk to the Car",
    id: "15sy_z9BAWzog0a-dHJ9Hct25gWWk6Oz_X_WxIdzO_l0",
    cover: "Talk to\nthe Car",
  },
  { n: 22, title: "Everything Is Late", id: "1BJtvVoy-Si7JBUIIY0Y_qjjlWUz0fhUOqViLUnMRIio" },
  { n: 23, title: "Write a Driver", id: "1j_htPwWHzx2SyltvpFAJNHYMBEwbXYn88_dpq52pQjU" },
  { n: 24, title: "Which Way Is Up?", id: "1XTKOsf1zC3W6znorrYdNlZkBxLsCHZuykg0oNCqQvnM" },
  { n: 25, title: "Find the Bug", id: "1kv-cK23HsPgfyBmwdwW-VWG43z4s_1eQZpjB6l2KL2Y" },
  {
    n: 26,
    title: "One Neuron at a Time",
    id: "1o6o8H50fE3kvF1_1FcFowmSjVvQu-SMKW69UdU77YWY",
    cover: "One Neuron\nat a Time",
  },
  { n: 27, title: "Learn by Trying", id: "1ul_GB_cuyH9RLhRGW5etRzMg1lylA6Xf8KKos6VdbOo" },
  {
    n: 28,
    title: "Who Pays for This?",
    id: "1Qgy2fjUtax6hOws5XiTk4uvZ2_t1GdV0n8yooCGeKkU",
    cover: "Who Pays\nfor This?",
  },
  { n: 29, title: "The Full-Size Kind", id: "1JAJmqURrHyBHuz1ghLTNNo4opMr3A0fXllVAMovfOsg" },
  { n: 30, title: "Take the Wheel", id: "1QTBWWgki6CC4t1DyJymy4xESCDs5RfDukwze-dlwTNk" },
];

/** The deck for an event, matched by its date in Fairfax. */
export function slidesFor(event: CalendarEvent): string | undefined {
  const day = event.allDay
    ? event.start
    : new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York" }).format(
        new Date(event.start),
      );
  const talk = TALKS.find((t) => t.date === day);
  return talk && slidesUrl(talk);
}
