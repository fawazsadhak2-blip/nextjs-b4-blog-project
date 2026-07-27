import Link from "next/link";
import { prisma } from "../../../lib/prisma";

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
}

const cardAccents = [
  {
    bar: "from-teal-400 to-cyan-500",
    chip: "bg-teal-100 text-teal-800",
    hover: "group-hover:border-teal-300",
    glow: "from-teal-200/50 to-cyan-100/30",
  },
  {
    bar: "from-amber-400 to-orange-500",
    chip: "bg-amber-100 text-amber-800",
    hover: "group-hover:border-amber-300",
    glow: "from-amber-200/50 to-orange-100/30",
  },
  {
    bar: "from-rose-400 to-pink-500",
    chip: "bg-rose-100 text-rose-800",
    hover: "group-hover:border-rose-300",
    glow: "from-rose-200/50 to-pink-100/30",
  },
  {
    bar: "from-emerald-400 to-lime-500",
    chip: "bg-emerald-100 text-emerald-800",
    hover: "group-hover:border-emerald-300",
    glow: "from-emerald-200/50 to-lime-100/30",
  },
  {
    bar: "from-sky-400 to-blue-500",
    chip: "bg-sky-100 text-sky-800",
    hover: "group-hover:border-sky-300",
    glow: "from-sky-200/50 to-blue-100/30",
  },
];

export default async function BlogPage() {
  const blogs = await prisma.blog.findMany({
    where: { is_public: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-teal-50 via-amber-50 to-rose-50">
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-teal-300/40 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-40 h-80 w-80 rounded-full bg-amber-300/35 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 left-1/3 h-64 w-64 rounded-full bg-rose-300/30 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-4 py-14 sm:px-6">
        <header className="mb-14 text-center">
          <p className="mb-3 inline-block rounded-lg bg-gradient-to-r from-teal-500 to-cyan-500 px-3 py-1 text-sm font-semibold text-white shadow-sm">
            Fresh reads
          </p>
          <h1 className="bg-gradient-to-r from-teal-700 via-amber-600 to-rose-600 bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-6xl">
            Blog
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-600">
            Stories, notes, and ideas from the community —{" "}
            <span className="font-semibold text-teal-700">
              {blogs.length} {blogs.length === 1 ? "post" : "posts"}
            </span>
          </p>
        </header>

        {blogs.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-teal-300 bg-white/70 py-16 text-center text-slate-500 backdrop-blur">
            No public blogs yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {blogs.map((blog, index) => {
              const accent = cardAccents[index % cardAccents.length];

              return (
                <Link
                  key={blog.blog_id}
                  href={`/blog/${blog.blog_id}`}
                  className={`group relative overflow-hidden rounded-2xl border border-white/80 bg-white/80 p-6 shadow-md backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-xl ${accent.hover}`}
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br opacity-0 transition duration-300 group-hover:opacity-100 ${accent.glow}`}
                  />
                  <div
                    className={`absolute left-0 top-0 h-1.5 w-full bg-gradient-to-r ${accent.bar}`}
                  />

                  <div className="relative">
                    <div className="mb-4 flex items-center gap-3">
                      <img
                        src={blog.blog_created_profile_url}
                        alt={blog.blog_created_by}
                        className="h-10 w-10 rounded-full object-cover ring-2 ring-white shadow"
                      />
                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {blog.blog_created_by}
                        </p>
                        <p className="text-xs text-slate-500">
                          {formatDate(blog.createdAt)}
                        </p>
                      </div>
                      <span
                        className={`ml-auto rounded-lg px-2.5 py-1 text-xs font-semibold ${accent.chip}`}
                      >
                        Public
                      </span>
                    </div>

                    <h2 className="mb-3 text-xl font-bold leading-snug text-slate-900 transition group-hover:text-teal-800">
                      {blog.blog_title}
                    </h2>

                    <p className="line-clamp-3 text-base leading-relaxed text-slate-600">
                      {blog.blog_short_description}
                    </p>

                    <span
                      className={`mt-5 inline-flex items-center gap-1 bg-gradient-to-r bg-clip-text text-sm font-bold text-transparent ${accent.bar}`}
                    >
                      Read more →
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
