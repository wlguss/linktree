import { connection } from "next/server";
import type { LinkItem } from "@/data/profile";
import { getClickCounts } from "@/lib/clicks";
import LinkList from "./LinkList";

/** 페이지 요청마다 모든 링크의 클릭 수를 한 번에 가져와 목록을 그린다. */
export default async function LinkListWithCounts({ links }: { links: LinkItem[] }) {
  // 클릭 수는 요청마다 새로 읽어야 하므로 프리렌더링을 여기서 멈춘다.
  // (try 밖에 두어야 Next.js가 보내는 중단 신호를 삼키지 않는다.)
  await connection();
  let counts: Record<string, number> | undefined;
  try {
    counts = await getClickCounts(links.map((link) => link.id));
  } catch (err) {
    // DB에 접속하지 못해도 링크는 계속 쓸 수 있게 숫자 없이 표시한다.
    console.error("클릭 수 조회 실패:", err);
  }
  return <LinkList links={links} counts={counts} />;
}
