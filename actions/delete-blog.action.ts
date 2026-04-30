'use server'

import { prisma } from "@/lib/prisma"
import { validateUser } from "./auth.action"

export const deleteBlog = async (blogId: string) => {
    const user = await validateUser()

    const blog = await prisma.blog.findUnique({
        where: { id: blogId }
    })

    if (blog?.userId !== user?.id) {
        return {
            errors: ['unauthorized'],
            success: ''
        }
    }

    await prisma.blog.delete({
        where: { id: blogId }
    })

    return {
        errors: [],
        success: 'Blog delete correctly'
    }
}