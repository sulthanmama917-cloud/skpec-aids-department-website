import type { Metadata } from "next";
import { NewsCard } from "@/components/NewsCard";
import { PageHero } from "@/components/PageHero";
import { PlaceholderNote } from "@/components/PlaceholderNote";
import { Reveal } from "@/components/Reveal";
import { news, newsCategories } from "@/data/content";

export const metadata: Metadata = {
  title: "News & Announcements",
  description:
    "Department news, circulars, academic updates and announcements from the AI&DS department at SKP Engineering College.",
};

export default function NewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Stay Updated"
        title="News & Announcements"
        description="Department news, circulars, academic updates, events and placement news — all in one place."
      />
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ul
            className="flex flex-wrap gap-2"
            aria-label="News categories"
          >
            {newsCategories.map((category) => (
              <li
                key={category}
                className="rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-slate-600 shadow-sm ring-1 ring-slate-200"
              >
                {category}
              </li>
            ))}
          </ul>

          {news.length > 0 ? (
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {news.map((item, i) => (
                <Reveal as="li" key={item.id} delay={(i % 3) * 90}>
                  <div id={item.id}>
                    <NewsCard item={item} />
                  </div>
                </Reveal>
              ))}
            </ul>
          ) : (
            <PlaceholderNote className="mt-10" />
          )}
        </div>
      </section>
    </>
  );
}
