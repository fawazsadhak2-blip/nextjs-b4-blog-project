import Link from "next/link";
import { prisma } from "../../../../lib/prisma";

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default async function BlogPostPage({ params }) {
  const { id } = await params;

  const blog = await prisma.blog.findUnique({
    where: { blog_id: id },
  });

  if (!blog) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-white">
        <p className="text-red-600">Blog not found.</p>
        <Link href="/blog" className="text-sm text-gray-600 underline">
          Back to blogs
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <article className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <Link
          href="/blog"
          className="mb-8 inline-block text-sm text-gray-500 hover:text-gray-900"
        >
          ← Back to blogs
        </Link>

        <h1 className="text-4xl font-bold leading-tight tracking-tight text-gray-900">
          {blog.blog_title}
        </h1>

        <div className="mt-6 flex items-center gap-3 border-b border-gray-200 pb-6">
          <img
            src={blog.blog_created_profile_url}
            alt={blog.blog_created_by}
            className="h-10 w-10 rounded-full bg-gray-200 object-cover"
          />
          <div>
            <p className="font-medium text-gray-900">{blog.blog_created_by}</p>
            <p className="text-sm text-gray-500">
              {formatDate(blog.createdAt)}
            </p>
          </div>
        </div>

        <p className="mt-6 text-lg text-gray-600">
          {blog.blog_short_description}
        </p>

        <div className="mt-8 whitespace-pre-wrap text-lg leading-relaxed text-gray-800">
          {blog.blog_content}
        </div>
      </article>
    </div>
  );
}
