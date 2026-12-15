import type { LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

type Props = {
  links: LinkItem[];
  /** 링크 id별 클릭 수. 없으면 숫자를 표시하지 않는다. */
  counts?: Record<string, number>;
};

export default function LinkList({ links, counts }: Props) {
  return (
    <ul className="flex w-full flex-col gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard id={link.id} title={link.title} url={link.url} initialCount={counts?.[link.id]} />
        </li>
      ))}
    </ul>
  );
}
