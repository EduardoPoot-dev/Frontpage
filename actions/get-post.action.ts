import { prisma } from "@/lib/prisma"

export const getPost = async (postId: string) => {
  const post = await prisma.post.findUnique({
    where: { id: postId },
    include: {
      blog: { select: { name: true, id: true } }
    }
  })

  return post
}