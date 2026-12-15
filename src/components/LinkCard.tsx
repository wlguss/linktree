"use client";

import { useState } from "react";

type Props = {
  id: string;
  title: string;
  url: string;
  /** 서버에서 가져온 클릭 수. 아직 불러오는 중이면 undefined */
  initialCount?: number;
};

export default function LinkCard({ id, title, url, initialCount }: Props) {
  const [count, setCount] = useState(initialCount);

  function handleClick() {
    // 새 탭으로 이동하므로 응답을 기다리지 않고 화면의 숫자를 먼저 올린다.
    setCount((c) => (c === undefined ? c : c + 1));
    const endpoint = `/api/clicks/${encodeURIComponent(id)}`;
    if (!navigator.sendBeacon?.(endpoint)) {
      fetch(endpoint, { method: "POST", keepalive: true }).catch(() => {});
    }
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="relative block w-full rounded-2xl border border-gray-200 bg-white px-16 py-5 text-center text-lg font-semibold text-gray-900 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-500 hover:shadow-md active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
    >
      {title}
      {count !== undefined && (
        <span
          aria-label={`클릭 ${count}회`}
          className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-medium text-gray-400 tabular-nums"
        >
          {count.toLocaleString()}
        </span>
      )}
    </a>
  );
}
