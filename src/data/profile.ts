export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 기준 경로 (예: "/profile.jpg"). 비워두면 이름 첫 글자로 표시 */
  image?: string;
  links: LinkItem[];
};

export const profile: Profile = {
  name: "유지현",
  bio: "24시간이 부족한 24살",
  image: "/profile.png",
  links: [
    { id: "instagram", title: "Instagram", url: "https://www.instagram.com/" },
    { id: "github", title: "GitHub", url: "https://github.com" },
    { id: "blog", title: "Blog", url: "https://velog.io" },
  ],
};
