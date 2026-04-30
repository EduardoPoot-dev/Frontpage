'use server'

import { prisma } from "@/lib/prisma"

export const markPostWithOpened = async (userId: string, postId: string) => {
    await prisma.postRead.upsert({
      where: {
        userId_postId: { userId, postId }
      },
      update: {},
      create: { userId, postId }
    })
}