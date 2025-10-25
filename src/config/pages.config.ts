export const PAGES = {
  HOME: "/",
  EXPLORE: "/explore",
  PROFILE_FAKE: "/profile-fake",
  SHOP: "/shop",
  SSG: "/ssg",
  ISR: "/isr",
  PROFILE: (username: string) => `/u/${username}`,
};
