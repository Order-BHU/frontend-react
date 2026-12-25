import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  COMMUNITY_PLAY_STORE_LINK,
  COMMUNITY_SUPPORT_EMAIL,
} from "@/constants/communityApp";
import { SCOOTER, WORDMARK } from "./brandPaths";

const TEXT: Record<string, { title: string; message: string }> = {
  c: {
    title: "Order from shops near you",
    message: "Open this community in the Order app to see its shops.",
  },
  invite: {
    title: "You've been invited",
    message: "Open this invite in the Order app to accept it.",
  },
  orders: {
    title: "Your order is in the app",
    message: "Go back to the Order app to see your payment and follow your order.",
  },
  billing: {
    title: "Your bill is in the app",
    message: "Go back to the Order app to see your community's bill.",
  },
};

/** For someone who opens an app link on a phone without the app, or on a computer. */
export default function AppLink() {
  const { pathname, search } = useLocation();
  const { title, message } = TEXT[pathname.split("/")[1]] ?? TEXT.c;

  // Invites are personal, so keep these pages out of search results.
  useEffect(() => {
    const robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    const before = robots?.content;
    if (robots) robots.content = "noindex";
    return () => {
      if (robots && before) robots.content = before;
    };
  }, []);

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-[#C4531A] px-6 pb-10 pt-8 text-white sm:px-10 lg:px-16 lg:py-12">
      <div className="flex items-center gap-3">
        <svg
          role="img"
          aria-label="Order"
          className="h-9 w-auto"
          viewBox={`0 0 ${WORDMARK.width} ${WORDMARK.height}`}
        >
          <path d={WORDMARK.d} fill="currentColor" fillRule="evenodd" />
        </svg>
        <span
          className="bg-white py-1 pl-3 pr-5 text-sm font-semibold text-black"
          style={{
            clipPath: "polygon(0 0, 100% 0, calc(100% - 10px) 50%, 100% 100%, 0 100%)",
          }}
        >
          For Community
        </span>
      </div>

      <svg
        aria-hidden="true"
        className="my-10 w-[118%] max-w-[560px] -translate-x-10 self-start lg:absolute lg:right-0 lg:top-1/2 lg:my-0 lg:w-[52%] lg:max-w-none lg:-translate-y-1/2 lg:translate-x-6"
        viewBox={`0 0 ${SCOOTER.width} ${SCOOTER.height}`}
      >
        <path d={SCOOTER.d} fill="currentColor" fillRule="evenodd" />
      </svg>

      <div className="mt-auto max-w-md lg:my-auto lg:max-w-[40%]">
        <h1 className="font-display text-4xl font-bold leading-tight tracking-tight lg:text-6xl">
          {title}
        </h1>
        <p className="mt-3 text-lg">{message}</p>
        <a
          href={`order:/${pathname}${search}`}
          className="mt-7 flex min-h-[54px] max-w-md items-center justify-center rounded-xl bg-white px-5 text-lg font-bold text-black transition-colors hover:bg-neutral-100"
        >
          Open the app
        </a>
        {COMMUNITY_PLAY_STORE_LINK ? (
          <a
            href={COMMUNITY_PLAY_STORE_LINK}
            className="mt-3 flex min-h-[54px] max-w-md items-center justify-center rounded-xl border-2 border-white px-5 text-lg font-bold transition-colors hover:bg-white/10"
          >
            Get it on Google Play
          </a>
        ) : (
          <p className="mt-5">
            Don&apos;t have it? The app is for Android phones and will be on
            Google Play soon.
          </p>
        )}
        <p className="mt-5">
          Need help? Email{" "}
          <a className="font-semibold underline" href={`mailto:${COMMUNITY_SUPPORT_EMAIL}`}>
            {COMMUNITY_SUPPORT_EMAIL}
          </a>
        </p>
      </div>
    </main>
  );
}
