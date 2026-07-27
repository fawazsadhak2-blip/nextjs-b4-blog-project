import { prisma } from "../../../../lib/prisma";

export async function GET() {
  try {
    const blogs = await prisma.blog.findMany();

    return Response.json({
      message: "Blogs fetched successfully",
      data: blogs,
    });
  } catch (error) {
    console.error(error);
    return Response.json(
      { message: "Failed to fetch blogs", error: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const {
      blog_title,
      blog_short_description,
      blog_content,
      blog_created_by,
      blog_created_profile_url,
      is_public,
    } = await request.json();

    const blog = await prisma.blog.create({
      data: {
        blog_title,
        blog_short_description,
        blog_content,
        blog_created_by,
        blog_created_profile_url,
        is_public: is_public ?? false,
      },
    });

    return Response.json(
      { message: "Blog created successfully", data: blog },
      { status: 201 }
    );
  } catch (error) {
    console.error(error);
    return Response.json(
      { message: "Failed to create blog", error: error.message },
      { status: 500 }
    );
  }
}
