'use server'

import { prisma } from "@/lib/prisma"
import { validateUser } from "./auth.action"
import { revalidatePath } from "next/cache"


export const deletePost = async (data:{postId: string, blogId: string}) => {
    const user = await validateUser()

    const blog = await prisma.blog.findUnique({
        where: { id: data.blogId }
    })

    if (blog?.userId !== user?.id) {
        return {
            errors: ['unauthorized'],
            success: ''
        }
    }

    await prisma.post.delete({
        where: { id: data.postId}
    })

    revalidatePath(`/profile/blog/${data.blogId}`)

    return {
        errors: [],
        success: 'Post delete correctly'
    }
}