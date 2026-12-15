import { Suspense } from "react";
import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import LinkListWithCounts from "@/components/LinkListWithCounts";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="flex min-h-screen justify-center bg-gradient-to-b from-emerald-50 to-gray-100 px-4 py-12 sm:py-16">
      <div className="flex w-full max-w-lg flex-col items-center gap-12">
        <ProfileHeader name={profile.name} bio={profile.bio} image={profile.image} />
        {/* 클릭 수를 불러오는 동안에는 숫자 없는 카드를 먼저 보여준다. */}
        <Suspense fallback={<LinkList links={profile.links} />}>
          <LinkListWithCounts links={profile.links} />
        </Suspense>
      </div>
    </main>
  );
}
