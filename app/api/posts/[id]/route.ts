import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(
  req: Request,
  props: { params: Promise<{ id: string }> }
) {
  const params = await props.params;
  const post = await prisma.post.findUnique({
    where: { id: Number(params.id) },
  });

  if (!post) return NextResponse.json(null, { status: 404 });

  return Response.json(post);
}

export async function PUT(
  req: Request,
  props: { params: Promise<{ id: string }> }
) {
  try {
    const params = await props.params;
    const { title, content } = await req.json();
    return Response.json(
      await prisma.post.update({
        where: { id: Number(params.id) },
        data: { title, content },
      })
    );
  } catch (error) {
    return new Response(error as BodyInit, {
      status: 500,
    });
  }
}

export async function DELETE(
  req: Request,
  props: { params: Promise<{ id: string }> }
) {
  try {
    const params = await props.params;
    return Response.json(
      await prisma.post.delete({
        where: { id: Number(params.id) },
      })
    );
  } catch (error) {
    return new Response(error as BodyInit, {
      status: 500,
    });
  }
}
