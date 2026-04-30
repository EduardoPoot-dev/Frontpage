import { prisma } from "@/lib/prisma"

export const getBlog = async (blogId: string) => {
  return await prisma.blog.findUnique({
    where: { id: blogId }
  })
}