import { prisma } from "../../../../../lib/prisma";

export async function GET(request, { params }) {
  try {
    const { id } = await params;

    const blog = await prisma.blog.findUnique({
      where: { blog_id: id },
    });

    if (!blog) {
      return Response.json({ message: "Blog not found" }, { status: 404 });
    }

    return Response.json({ message: "Blog fetched successfully", data: blog });
  } catch (error) {
    console.error(error);
    return Response.json(
      { message: "Failed to fetch blog", error: error.message },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const {
      blog_title,
      blog_short_description,
      blog_content,
      blog_created_by,
      blog_created_profile_url,
      is_public,
    } = await request.json();

    const blog = await prisma.blog.update({
      where: { blog_id: id },
      data: {
        blog_title,
        blog_short_description,
        blog_content,
        blog_created_by,
        blog_created_profile_url,
        is_public,
      },
    });

    return Response.json({ message: "Blog updated successfully", data: blog });
  } catch (error) {
    console.error(error);

    if (error.code === "P2025") {
      return Response.json({ message: "Blog not found" }, { status: 404 });
    }

    return Response.json(
      { message: "Failed to update blog", error: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    const blog = await prisma.blog.delete({
      where: { blog_id: id },
    });

    return Response.json({ message: "Blog deleted successfully", data: blog });
  } catch (error) {
    console.error(error);

    if (error.code === "P2025") {
      return Response.json({ message: "Blog not found" }, { status: 404 });
    }

    return Response.json(
      { message: "Failed to delete blog", error: error.message },
      { status: 500 }
    );
  }
}
