import { incrementClick } from "@/lib/clicks";
import { profile } from "@/data/profile";

const validIds = new Set(profile.links.map((link) => link.id));

export async function POST(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  // 등록된 링크만 집계해 임의 문서가 생기지 않게 한다.
  if (!validIds.has(id)) {
    return Response.json({ error: "알 수 없는 링크입니다." }, { status: 404 });
  }
  try {
    const count = await incrementClick(id);
    return Response.json({ id, count });
  } catch (err) {
    console.error("클릭 수 저장 실패:", err);
    return Response.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
