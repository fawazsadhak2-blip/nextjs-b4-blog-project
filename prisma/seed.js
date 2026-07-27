require("dotenv/config");
const { randomUUID } = require("crypto");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

const blogs = [
  {
    blog_title: "Getting Started with Next.js",
    blog_short_description: "Learn the basics of Next.js App Router.",
    blog_content: "Next.js makes it easy to build full-stack React applications with routing, API routes, and server components.",
    blog_created_by: "Admin",
    blog_created_profile_url: "https://example.com/admin.png",
    is_public: true,
  },
  {
    blog_title: "Prisma with PostgreSQL",
    blog_short_description: "Connect your Next.js app to Neon PostgreSQL using Prisma.",
    blog_content: "Prisma is an ORM that helps you read and write data from your database with type-safe queries.",
    blog_created_by: "Admin",
    blog_created_profile_url: "https://example.com/admin.png",
    is_public: true,
  },
];

async function main() {
  for (const blog of blogs) {
    await prisma.blog.upsert({
      where: { blog_title: blog.blog_title },
      update: blog,
      create: { ...blog, blog_id: randomUUID() },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
