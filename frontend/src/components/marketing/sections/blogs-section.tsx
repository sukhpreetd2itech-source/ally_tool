import { BLOGS } from "@/constants/marketing";
import { SectionHeading } from "../section-heading";

export function BlogsSection() {
  return (
    <section id="blogs" className="bg-surface py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            align="left"
            eyebrow="Latest Blogs"
            title={
              <>
                Insights That Drive <em className="not-italic text-primary">Accessibility</em> Forward
              </>
            }
          />
          <a
            href="#"
            className="shrink-0 rounded-lg border border-primary px-5 py-2.5 text-sm font-semibold text-primary hover:bg-primary-muted"
          >
            All Blogs
          </a>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {BLOGS.map((blog) => (
            <article
              key={blog.title}
              className="group flex flex-col overflow-hidden rounded-xl border border-border bg-white shadow-sm transition hover:shadow-lg"
            >
              <div className="h-44 bg-gradient-to-br from-primary-muted via-primary-light to-white" />
              <div className="flex flex-1 flex-col p-6">
                <time className="text-xs font-medium text-muted">{blog.date}</time>
                <h3 className="mt-2 text-lg font-bold leading-snug text-foreground group-hover:text-primary">
                  {blog.title}
                </h3>
                <p className="mt-3 flex-1 text-sm text-muted line-clamp-3">{blog.excerpt}</p>
                <a href="#" className="mt-5 inline-flex text-sm font-semibold text-primary hover:underline">
                  Read More →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
