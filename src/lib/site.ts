/** Links used in more than one place. */
export const JOIN_URL =
  "https://atlasautoware.notion.site/Atlas-Autoware-Join-the-Team-40052980035081a59f65e760824601e8";
export const GITHUB_URL = "https://github.com/AtlasAutoware";
export const LINKEDIN_URL = "https://www.linkedin.com/company/100594298/";
export const PHONE = "703-357-3347";
export const PHONE_HREF = "tel:+17033573347";

export const EXT = { target: "_blank", rel: "noopener noreferrer" } as const;

/**
 * What is true of the car today. These lines go out of date first, so they live together:
 * change them here when the sensors go back on or the software takes over the driving.
 */
export const NOW = {
  sensors: "Both are off the car right now while we work on it.",
  photo:
    "This is the car in December 2026, still being worked on. The camera and the lidar are off for now. Drag the bar to put them back on.",
  driving:
    "Today a person drives the car, from a web browser. The software that will take over is still learning in simulation, where it succeeded in 92.0% of its runs. Getting it from there onto the floor is what we’re working on.",
} as const;

/** President of Atlas Autoware and of the TJ Self-Driving Cars club since December 21, 2026. */
export const PRESIDENT = "Eshan Gillani";
