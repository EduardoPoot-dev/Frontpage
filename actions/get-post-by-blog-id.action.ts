'use server'

import { prisma } from "@/lib/prisma"

export const getPostsByBlog = async (take: number, skip: number, blogId: string) => {
    const whereClause = { blogId }

    const [total, posts] = await prisma.$transaction([
        prisma.post.count({where: whereClause}),

        prisma.post.findMany({
            where: whereClause,
            take,
            skip,
            include: { blog: true }
        })
    ])

    return {total, posts}
}
