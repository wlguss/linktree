import { getMongoClient } from "./mongodb";

type ClickDoc = { _id: string; count: number };

async function clicksCollection() {
  const client = await getMongoClient();
  // URI에 DB 이름이 없으면 기본 "test" DB가 쓰이므로 이름을 명시한다.
  return client.db("linktree").collection<ClickDoc>("clicks");
}

/** 주어진 링크들의 클릭 수를 한 번에 가져온다. 기록이 없는 링크는 0. */
export async function getClickCounts(ids: string[]): Promise<Record<string, number>> {
  const counts: Record<string, number> = Object.fromEntries(ids.map((id) => [id, 0]));
  const col = await clicksCollection();
  const docs = await col.find({ _id: { $in: ids } }).toArray();
  for (const doc of docs) counts[doc._id] = doc.count;
  return counts;
}

/** 링크 클릭 수를 1 늘리고 새 값을 돌려준다. 문서가 없으면 0에서 시작해 만든다. */
export async function incrementClick(id: string): Promise<number> {
  const col = await clicksCollection();
  const doc = await col.findOneAndUpdate(
    { _id: id },
    { $inc: { count: 1 } },
    { upsert: true, returnDocument: "after" },
  );
  return doc?.count ?? 1;
}
